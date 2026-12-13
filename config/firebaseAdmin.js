const admin = require('firebase-admin');
const config = require('./index');

let app = null;

function getFirebaseAdminApp() {
  if (app) return app;
  if (!config.FIREBASE_SERVICE_ACCOUNT_KEY) {
    throw new Error('FIREBASE_SERVICE_ACCOUNT_KEY is not configured');
  }
  const serviceAccount = JSON.parse(config.FIREBASE_SERVICE_ACCOUNT_KEY);
  app = admin.initializeApp({ credential: admin.credential.cert(serviceAccount) });
  return app;
}

function getFirestoreDb() {
  return getFirebaseAdminApp().firestore();
}

module.exports = { getFirestoreDb };
