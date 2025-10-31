'use server';

/**
 * @fileOverview An AI chatbot that answers user questions about cybersecurity.
 * 
 * - askCyberGuide - A function that handles the chatbot interaction.
 * - AskCyberGuideInput - The input type for the askCyberGuide function.
 * - AskCyberGuideOutput - The return type for the askCyberGuide function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AskCyberGuideInputSchema = z.object({
  question: z.string().describe('The user question about cybersecurity.'),
});
export type AskCyberGuideInput = z.infer<typeof AskCyberGuideInputSchema>;

const AskCyberGuideOutputSchema = z.object({
  answer: z.string().describe('The chatbot answer to the user question.'),
});
export type AskCyberGuideOutput = z.infer<typeof AskCyberGuideOutputSchema>;

export async function askCyberGuide(input: AskCyberGuideInput): Promise<AskCyberGuideOutput> {
  return askCyberGuideFlow(input);
}

const prompt = ai.definePrompt({
  name: 'askCyberGuidePrompt',
  input: {schema: AskCyberGuideInputSchema},
  output: {schema: AskCyberGuideOutputSchema},
  prompt: `You are an AI Cyber Guide chatbot that answers user questions about cybersecurity.
  Your goal is to provide informative and helpful responses to improve the user's understanding of online safety.
  Answer the following question:
  {{question}}`,
});

const askCyberGuideFlow = ai.defineFlow(
  {
    name: 'askCyberGuideFlow',
    inputSchema: AskCyberGuideInputSchema,
    outputSchema: AskCyberGuideOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
