const { throwBadRequestError, throwNotFoundError, throwServerError } = require('../utils/throwErrors');
const { stockpileValidators } = require('../validators');
const mailServices = require('./mail.services');
const { getFirestoreDb } = require('../config/firebaseAdmin');
const { escapeHtml, buildEmailShell } = require('../utils/emailTemplate');
const config = require('../config');

// Days-remaining thresholds that trigger an automatic reminder email.
// Each fires at most once per pile — tracked via remindersSentDays on the doc.
const REMINDER_THRESHOLDS = [7, 3, 1, 0];

class StockpileServices {
  #daysRemaining(expiresAt) {
    const ms = new Date(expiresAt).getTime() - Date.now();
    return Math.ceil(ms / (1000 * 60 * 60 * 24));
  }

  #buildReminderEmailHtml(pile, remaining) {
    const itemsList = (pile.items || [])
      .map((item) => `
        <tr>
          <td style="padding:8px;border-bottom:1px solid #e5e7eb;">${escapeHtml(item.book?.title ?? 'Book')}</td>
          <td style="padding:8px;border-bottom:1px solid #e5e7eb;text-align:center;">${item.quantity}</td>
        </tr>
      `)
      .join('');
    const statusLine = remaining > 0
      ? `Your stockpile is held for <strong>${remaining} more day${remaining === 1 ? '' : 's'}</strong>.`
      : 'Your stockpile\'s hold period has ended.';

    const bodyHtml = `
      <h2 style="margin: 0 0 16px; font-size: 22px; font-weight: 600; color: #1e40af;">
        Stockpile Reminder
      </h2>
      <p style="margin: 0 0 20px; font-size: 16px; line-height: 1.6; color: #4b5563;">
        Hi ${escapeHtml(pile.customerName)},
      </p>
      <p style="margin: 0 0 20px; font-size: 16px; line-height: 1.6; color: #4b5563;">
        ${statusLine}
      </p>
      <p style="margin: 0 0 8px; font-size: 15px; color: #1f2937;">Here's what's in your stockpile:</p>
      <table style="width:100%; border-collapse:collapse; margin-bottom: 20px;">
        <thead>
          <tr style="background:#eff6ff;">
            <th style="padding:8px; text-align:left; color:#1e40af; font-size:13px;">Item</th>
            <th style="padding:8px; text-align:center; color:#1e40af; font-size:13px;">Qty</th>
          </tr>
        </thead>
        <tbody>${itemsList}</tbody>
      </table>
      <p style="margin: 0; font-size: 15px; color: #4b5563; line-height: 1.6;">
        Please get in touch with us to arrange pickup or delivery before it's released.
      </p>
    `;

    return buildEmailShell({
      appName: 'Wandyte Book Sales',
      documentTitle: 'Stockpile Reminder',
      subtitle: 'Stockpile Reminder',
      bodyHtml,
      contactEmail: config.CONFIG_EMAIL || 'wandytesales@gmail.com',
    });
  }

  async #emailForPile(pile, remaining) {
    await mailServices.sendEmail({
      to: pile.customerEmail,
      subject: remaining > 0
        ? `Reminder: your stockpile closes in ${remaining} day${remaining === 1 ? '' : 's'}`
        : 'Your stockpile hold has ended',
      html: this.#buildReminderEmailHtml(pile, remaining),
    });
  }

  // Admin-triggered, on-demand reminder for a single pile.
  async sendReminder(reqBody) {
    const validatorResponse = stockpileValidators.sendReminderValidator(reqBody);
    if (validatorResponse.error) return throwBadRequestError(validatorResponse.error);

    const db = getFirestoreDb();
    const pileRef = db.collection('stockpiles').doc(reqBody.pileId);
    const pileSnap = await pileRef.get();
    if (!pileSnap.exists) return throwNotFoundError('Stockpile not found');

    const pile = pileSnap.data();
    const remaining = this.#daysRemaining(pile.expiresAt);

    try {
      await this.#emailForPile(pile, remaining);
    } catch (err) {
      return throwServerError(`Failed to send reminder email: ${err.message}`);
    }

    // Also record whichever threshold this covers, so the daily cron doesn't
    // send a second, redundant reminder later the same day.
    const alreadySent = pile.remindersSentDays ?? [];
    const thresholdHit = REMINDER_THRESHOLDS.find(
      (threshold) => remaining <= threshold && !alreadySent.includes(threshold),
    );

    const now = new Date().toISOString();
    await pileRef.update({
      ...(thresholdHit !== undefined ? { remindersSentDays: [...alreadySent, thresholdHit] } : {}),
      lastReminderSentAt: now,
      updatedAt: now,
    });

    return { success: true, sentTo: pile.customerEmail };
  }

  // Daily automatic sweep — called by the cron job.
  async checkExpiringPiles() {
    const db = getFirestoreDb();
    const snapshot = await db.collection('stockpiles').where('status', '==', 'active').get();

    for (const docSnap of snapshot.docs) {
      const pile = docSnap.data();
      const remaining = this.#daysRemaining(pile.expiresAt);
      const alreadySent = pile.remindersSentDays ?? [];

      const thresholdHit = REMINDER_THRESHOLDS.find(
        (threshold) => remaining <= threshold && !alreadySent.includes(threshold),
      );
      if (thresholdHit === undefined) continue;

      try {
        await this.#emailForPile(pile, remaining);

        const now = new Date().toISOString();
        await docSnap.ref.update({
          remindersSentDays: [...alreadySent, thresholdHit],
          lastReminderSentAt: now,
          updatedAt: now,
        });
      } catch (err) {
        console.log(`Failed to send stockpile reminder for ${docSnap.id}: ${err.message}`);
      }
    }
  }
}

module.exports = new StockpileServices();
