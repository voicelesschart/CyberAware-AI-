'use server';

import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';

export async function logVideoWatch(userId: string, videoTitle: string) {
  try {
    await addDoc(collection(db, 'video_logs'), {
      userId,
      videoTitle,
      watchedAt: serverTimestamp(),
    });
  } catch (error) {
    console.error('Error logging video watch:', error);
    // Don't bother the user with this error
  }
}
