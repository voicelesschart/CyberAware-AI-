'use server';

import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import * as z from 'zod';

import { db } from '@/lib/firebase';

const formSchema = z.object({
  name: z.string(),
  email: z.string().email(),
  message: z.string(),
});

export async function submitContactForm(values: z.infer<typeof formSchema>) {
  try {
    const validatedData = formSchema.parse(values);
    await addDoc(collection(db, 'messages'), {
      ...validatedData,
      submittedAt: serverTimestamp(),
    });
    return { success: true };
  } catch (error) {
    console.error('Error submitting contact form:', error);
    throw new Error('Could not submit form.');
  }
}
