'use server';

import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { submitSafeBrowsingFeedback as submitSafeBrowsingFeedbackFlow } from '@/ai/flows/safe-browsing-feedback';

export async function scanUrl(url: string, userId: string) {
  const apiKey = process.env.GOOGLE_SAFE_BROWSING_API_KEY;
  if (!apiKey) {
    console.error('Google Safe Browsing API key is not set.');
    throw new Error('Server configuration error.');
  }

  const apiUrl = `https://safebrowsing.googleapis.com/v4/threatMatches:find?key=${apiKey}`;

  try {
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        client: { clientId: 'CyberAwareAI', clientVersion: '1.0' },
        threatInfo: {
          threatTypes: ['MALWARE', 'SOCIAL_ENGINEERING', 'UNWANTED_SOFTWARE', 'POTENTIALLY_HARMFUL_APPLICATION'],
          platformTypes: ['ANY_PLATFORM'],
          threatEntryTypes: ['URL'],
          threatEntries: [{ url }],
        },
      }),
    });
    
    if (!response.ok) {
        console.error("Safe Browsing API Error:", await response.text());
        throw new Error('Failed to fetch from Safe Browsing API.');
    }

    const data = await response.json();
    const isSafe = !data.matches;

    await addDoc(collection(db, 'scans'), {
      url,
      safe: isSafe,
      checkedAt: serverTimestamp(),
      userId: userId,
    });
    
    return {
      safe: isSafe,
      message: isSafe
        ? 'This link appears to be safe!'
        : 'Suspicious link detected! We recommend not visiting this site.',
    };
  } catch (error) {
    console.error('Error checking link:', error);
    throw new Error('Internal server error while checking the link.');
  }
}

export async function submitUrlFeedback(data: {url: string; feedbackText: string; isSafe: boolean, userId: string;}) {
    try {
        const result = await submitSafeBrowsingFeedbackFlow({
            url: data.url,
            feedbackText: data.feedbackText,
            isSafe: data.isSafe,
        });

        await addDoc(collection(db, 'feedback'), {
            ...data,
            ...result,
            submittedAt: serverTimestamp(),
        });

        return { success: true };
    } catch(error) {
        console.error("Error submitting feedback:", error);
        throw new Error("Could not submit feedback.");
    }
}
