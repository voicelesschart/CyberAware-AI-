
'use server';

import { scanUrlFlow } from '@/ai/flows/scan-url-flow';
import { db } from '@/firebase/client';
import { getYouTubeVideos } from '@/lib/youtube';
import { collection, getDocs } from 'firebase/firestore';

export async function scanUrl(url: string) {
  const result = await scanUrlFlow({ urlToScan: url });
  // User-specific tracking removed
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
