import * as admin from 'firebase-admin';

const serviceAccount = process.env.FIREBASE_SERVICE_ACCOUNT
  ? JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT)
  : undefined;

let adminApp: admin.app.App;

export function getFirebaseAdminApp(): admin.app.App {
  if (!admin.apps.length) {
    if (!serviceAccount) {
      console.warn("FIREBASE_SERVICE_ACCOUNT environment variable is not set. Using default credentials.");
      admin.initializeApp();
    } else {
      admin.initializeApp({
        credential: admin.credential.cert(serviceAccount),
      });
    }
  }
  return admin.app();
}
