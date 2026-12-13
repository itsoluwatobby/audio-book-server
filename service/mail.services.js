const axios = require('axios');
const config = require('../config');
const { throwBadRequestError, throwServerError } = require('../utils/throwErrors');

class MailServices {
  async sendEmail({ to, subject, html }) {
    if (!to || !subject || !html) throwBadRequestError('to, subject and html are required');

    try {
      await axios.post(
        'https://api.resend.com/emails',
        { from: config.MAIL_FROM, to, subject, html },
        { headers: { Authorization: `Bearer ${config.RESEND_API_KEY}`, 'Content-Type': 'application/json' } },
      );
    } catch (err) {
      throwServerError(err.response?.data?.message || err.message);
    }
  }
}

module.exports = new MailServices();
