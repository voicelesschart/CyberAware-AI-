
'use server';

import { scanUrlFlow } from '@/ai/flows/scan-url-flow';
import { db } from '@/firebase/client';
import { getYouTubeVideos } from '@/lib/youtube';
import { collection, getDocs } from 'firebase/firestore';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';

export async function scanUrl(url: string) {
  const result = await scanUrlFlow({ urlToScan: url });
  // User-specific tracking removed
  return result;
}

export async function getTips() {
    const tipsCollection = collection(db, "tips");
    try {
        const tipsSnapshot = await getDocs(tipsCollection);
        const tips = tipsSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        return tips as { id: string, title: string, content: string, category: string }[];
    } catch (error) {
        // This is a single-time read, so we can't use the non-blocking helpers.
        // We will construct and throw the error manually in case of a permission issue.
        const permissionError = new FirestorePermissionError({
            path: tipsCollection.path,
            operation: 'list',
        });
        errorEmitter.emit('permission-error', permissionError);
        // Re-throw the original error or the new one to ensure the client knows something went wrong.
        throw permissionError;
    }
}

export async function getVideos() {
    return getYouTubeVideos();
}
