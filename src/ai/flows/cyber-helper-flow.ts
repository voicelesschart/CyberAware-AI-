'use server';

import { ai } from '@/ai/genkit';
import { z } from 'zod';

// No schema needed for simple string in/out, but good practice for complex types.

export async function cyberHelper(prompt: string): Promise<string> {
  const result = await cyberHelperFlow(prompt);
  return result;
}

const cyberHelperFlow = ai.defineFlow(
  {
    name: 'cyberHelperFlow',
    inputSchema: z.string(),
    outputSchema: z.string(),
  },
  async (prompt) => {
    const llmResponse = await ai.generate({
      model: 'gemini-1.5-flash-latest',
      prompt: `You are an expert cybersecurity assistant. Your role is to provide clear, concise, and helpful answers to user questions about cybersecurity. Do not provide dangerous or harmful advice.
      
      User question: "${prompt}"
      
      Your answer:`,
      config: {
        // Lower temperature for more factual, less creative answers.
        temperature: 0.3,
      },
    });

    return llmResponse.text;
  }
);
