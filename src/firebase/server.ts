import * as admin from 'firebase-admin';

if (!admin.apps.length) {
  // When deployed to App Hosting, the Admin SDK can automatically discover credentials.
  admin.initializeApp();
}

const db = admin.firestore();
const auth = admin.auth();

export { db, auth };
