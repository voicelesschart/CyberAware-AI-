
'use server';

import { db } from '@/firebase/server';
import { arrayUnion, doc, setDoc, increment } from 'firebase/firestore';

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

  try {
    const userRef = doc(db, 'users', userId);
    // Use setDoc with merge:true to create the document if it doesn't exist
    await setDoc(userRef, {
      total_scans: increment(1),
      // Use arrayUnion to add to the array, but Firestore limites arrayUnion to one element at a time in server sdk
      // A transaction or read-then-write would be better, but for simplicity we'll overwrite and prepend.
      // A better approach for production would be a subcollection.
      recent_scans: arrayUnion(result), 
    }, { merge: true });

  } catch (error: any) {
      if (error.code === 'not-found') {
          // If document doesn't exist, create it.
           const userRef = doc(db, 'users', userId);
           await setDoc(userRef, {
                name: 'Guest',
                email: 'guest@example.com',
                createdAt: new Date(),
                total_scans: 1,
                recent_scans: [result],
           });
      } else {
        console.error("Failed to save scan result to Firestore:", error);
        // Don't throw, as the scan itself was successful
      }
  }

  return result;
}

export async function getTips() {
    const tipsSnapshot = await db.collection('tips').get();
    const tips = tipsSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    return tips;
}
