
'use server';

import { arrayUnion, doc, setDoc, increment, getDocs, collection } from 'firebase/firestore';
import { db } from '@/firebase/client'; // Use client db

export async function scanUrl(url: string, userId: string) {
  if (!userId) {
    throw new Error('User ID is required to scan a URL.');
  }

  let status: 'Safe' | 'Suspicious' | 'Malicious' = 'Safe';
  let reason = 'URL appears to be safe.';

  const suspiciousKeywords = ['login', 'verify', 'bank', 'update', 'secure', 'password', 'account'];

  if (!url.startsWith('https://')) {
    status = 'Suspicious';
    reason = 'URL does not use a secure connection (HTTPS).';
  } else if (url.length > 100) {
    status = 'Suspicious';
    reason = 'URL is unusually long, which can be a tactic to hide the real domain.';
  } else if ((url.match(/\./g) || []).length > 3) {
    status = 'Suspicious';
    reason = 'URL has a high number of subdomains, which can be a sign of a phishing attempt.';
  } else if (suspiciousKeywords.some(keyword => url.toLowerCase().includes(keyword))) {
    status = 'Suspicious';
    reason = 'URL contains keywords often associated with phishing attempts.';
  }

  const result = {
    url,
    status,
    reason,
    scannedAt: new Date().toISOString(),
  };

  const userRef = doc(db, 'users', userId);

  // Using setDoc with merge will create or update the document.
  // The recent_scans will be overwritten, but for a guest user this is acceptable.
  // A subcollection would be better for a real multi-user app.
  const userDoc = await setDoc(userRef, {
      total_scans: increment(1),
      recent_scans: arrayUnion(result)
  }, { merge: true }).catch(async (e) => {
    // If merge fails because doc doesn't exist, create it.
     await setDoc(userRef, {
        name: 'Guest',
        email: 'guest@example.com',
        createdAt: new Date(),
        total_scans: 1,
        recent_scans: [result],
     });
  });

  return result;
}

export async function getTips() {
    const tipsRef = collection(db, 'tips');
    const tipsSnapshot = await getDocs(tipsRef);
    const tips = tipsSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    return tips;
}
