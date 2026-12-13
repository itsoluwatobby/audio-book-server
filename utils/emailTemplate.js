// Shared HTML shell for all outgoing transactional emails (Resend), styled to
// match the storefront's Firebase Auth password-reset template so every email
// the store sends looks the same.

const escapeHtml = (value) =>
  String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const buildEmailButton = (label, href) => `
  <div style="text-align: center; margin: 32px 0;">
    <a href="${href}" style="display: inline-block; background-color: #1567ec; color: #ffffff; font-size: 16px; font-weight: 600; text-decoration: none; padding: 14px 36px; border-radius: 8px; box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);">
      ${escapeHtml(label)}
    </a>
  </div>
`;

const buildEmailShell = ({
  appName,
  documentTitle,
  subtitle,
  bodyHtml,
  contactEmail = 'wandytesales@gmail.com',
  tagline = 'Your destination for thrift & preloved books',
}) => {
  const safeAppName = escapeHtml(appName);
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>${escapeHtml(documentTitle)}</title>
</head>
<body style="margin: 0; padding: 0; background-color: #f4f7fb; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color: #f4f7fb; padding: 20px 0;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 8px 25px rgba(59, 130, 246, 0.1);">
          <tr>
            <td style="background: linear-gradient(135deg, #1d6ded 0%, #0227a4 100%); padding: 32px 24px; text-align: center;">
              <h1 style="color: #ffffff; margin: 0; font-size: 28px; font-weight: 600; letter-spacing: -0.5px;">
                ${safeAppName}
              </h1>
              <p style="color: #dbeafe; margin: 8px 0 0; font-size: 14px; font-weight: 500;">
                ${escapeHtml(subtitle)}
              </p>
            </td>
          </tr>

          <tr>
            <td style="padding: 32px 28px; color: #1f2937;">
              ${bodyHtml}
            </td>
          </tr>

          <tr>
            <td style="background-color: #1e293b; padding: 24px; text-align: center; color: #94a3b8; font-size: 13px;">
              <p style="margin: 0 0 8px;">
                <strong>${safeAppName}</strong> — ${escapeHtml(tagline)}
              </p>
              <p style="margin: 0; line-height: 1.5;">
                This is an automated message, please do not reply. Need help?<br />
                Contact us at <a href="mailto:${contactEmail}" style="color: #60a5fa; text-decoration: underline;">${escapeHtml(contactEmail)}</a>
              </p>
              <p style="margin: 12px 0 0; font-size: 12px; color: #64748b;">
                © ${new Date().getFullYear()} ${safeAppName}. All rights reserved.
              </p>
            </td>
          </tr>
        </table>

        <table role="presentation" width="100%" style="max-width: 600px; margin: 16px auto 0;">
          <tr>
            <td align="center" style="font-size: 12px; color: #94a3b8;">
              <p style="margin: 0;">
                Sent with <span style="color: #1866e2;">❤</span> from ${safeAppName}
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
`;
};

module.exports = { escapeHtml, buildEmailButton, buildEmailShell };
