'use server';

import {
  arrayUnion,
  doc,
  setDoc,
  increment,
  getDocs,
  collection,
} from 'firebase/firestore';
import { db } from '@/firebase/client';
import { scanUrlFlow } from '@/ai/flows/scan-url-flow';
import { getYouTubeVideos } from '@/lib/youtube';

export async function scanUrl(url: string, userId: string) {
  if (!userId) {
    throw new Error('User ID is required to scan a URL.');
  }

  // Call the Genkit flow to analyze the URL
  const aiResult = await scanUrlFlow({ urlToScan: url });

  const result = {
    url,
    status: aiResult.status,
    reason: aiResult.reason,
    scannedAt: new Date().toISOString(),
  };

  const userRef = doc(db, 'users', userId);

  // Use setDoc with merge to create or update the document.
  await setDoc(
    userRef,
    {
      total_scans: increment(1),
      recent_scans: arrayUnion(result),
    },
    { merge: true }
  );

  return result;
}

export async function getTips() {
  const tipsRef = collection(db, 'tips');
  const tipsSnapshot = await getDocs(tipsRef);
  const tips = tipsSnapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
  return tips;
}

export async function getVideos() {
  try {
    const videos = await getYouTubeVideos();
    return videos;
  } catch (error) {
    console.error('Error fetching youtube videos', error);
    return [];
  }
}
