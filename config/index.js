const dotenv = require('dotenv');
dotenv.config();

module.exports = {
  ErrorNames: require('./errorNames'),
  PORT: process.env.PORT,
  DB_URL: process.env.DB_URL,
  CONFIG_EMAIL: process.env.CONFIG_EMAIL,
  ALLOWED_ORIGINS: process.env.ALLOWED_ORIGINS,
  CLOUDINARY_SECRET: process.env.CLOUDINARY_SECRET,
  CLOUDINARY_KEY: process.env.CLOUDINARY_KEY,
  CLOUDINARY_CLOUD_NAME: process.env.CLOUDINARY_CLOUD_NAME,
  appId: process.env.appId,
  googleSheetBaseURL: process.env.GOOGLE_SHEET,
  AdminDeviceIds: process.env.ADMIN_DEVICE_IDS?.split(','),
  RESEND_API_KEY: process.env.RESEND_API_KEY,
  MAIL_FROM: process.env.MAIL_FROM,
  ADMIN_API_KEY: process.env.ADMIN_API_KEY,
  FIREBASE_SERVICE_ACCOUNT_KEY: process.env.FIREBASE_SERVICE_ACCOUNT_KEY,
};
