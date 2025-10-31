'use server';

import { scanUrlFlow } from '@/ai/flows/scan-url-flow';
import { db } from '@/firebase/client';
import { getYouTubeVideos } from '@/lib/youtube';
import { collection, getDocs, doc, updateDoc, arrayUnion, increment, serverTimestamp } from 'firebase/firestore';

export async function scanUrl(url: string, userId: string) {
  const result = await scanUrlFlow({ urlToScan: url });
  
  if (userId) {
    const userRef = doc(db, 'users', userId);
    await updateDoc(userRef, {
      total_scans: increment(1),
      recent_scans: arrayUnion({
        url,
        status: result.status,
        scannedAt: new Date().toISOString(),
      })
    });
  }

  return result;
}

export async function getTips() {
    const tipsSnapshot = await getDocs(collection(db, "tips"));
    const tips = tipsSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    return tips as { id: string, title: string, content: string, category: string }[];
}

export async function getVideos() {
    return getYouTubeVideos();
}
