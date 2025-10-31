'use server';
/**
 * @fileOverview This file defines the Genkit flow for handling user feedback on Safe Browsing results.
 *
 * It includes:
 * - submitSafeBrowsingFeedback - Accepts user feedback on a URL's safety and determines if admin review is needed.
 * - SafeBrowsingFeedbackInput - The input type for the submitSafeBrowsingFeedback function.
 * - SafeBrowsingFeedbackOutput - The return type for the submitSafeBrowsingFeedback function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SafeBrowsingFeedbackInputSchema = z.object({
  url: z.string().describe('The URL the user is providing feedback on.'),
  isSafe: z.boolean().describe('Whether the user believes the URL is safe (true) or unsafe (false).'),
  feedbackText: z.string().describe('Additional feedback from the user about why they disagree with the assessment.'),
});
export type SafeBrowsingFeedbackInput = z.infer<typeof SafeBrowsingFeedbackInputSchema>;

const SafeBrowsingFeedbackOutputSchema = z.object({
  needsAdminReview: z.boolean().describe('Whether the feedback requires manual review by an administrator.'),
  reason: z.string().describe('The reason why the feedback needs admin review, or why it does not.'),
});
export type SafeBrowsingFeedbackOutput = z.infer<typeof SafeBrowsingFeedbackOutputSchema>;

export async function submitSafeBrowsingFeedback(input: SafeBrowsingFeedbackInput): Promise<SafeBrowsingFeedbackOutput> {
  return safeBrowsingFeedbackFlow(input);
}

const prompt = ai.definePrompt({
  name: 'safeBrowsingFeedbackPrompt',
  input: {schema: SafeBrowsingFeedbackInputSchema},
  output: {schema: SafeBrowsingFeedbackOutputSchema},
  prompt: `You are an expert cybersecurity analyst who evaluates user feedback on Safe Browsing results.

  A user has submitted feedback on a URL, indicating whether they believe it is safe or unsafe, and providing additional context.

  Your task is to determine whether this feedback requires manual review by an administrator.

  Consider the following factors:
  - Contradictory information: If the user's assessment strongly contradicts the Safe Browsing result and provides a reasonable explanation, it may warrant review.
  - Severity of potential harm: If the URL, if unsafe, could cause significant harm (e.g., financial loss, data breach), prioritize review.
  - Clarity of feedback:  If the feedback is vague or doesn't provide a clear reason for disagreement, it may not require review.
  - Confidence level: If you are uncertain, err on the side of caution and recommend review.

  Here's the user feedback:
  URL: {{{url}}}
  User believes it is safe: {{{isSafe}}}
  Feedback: {{{feedbackText}}}

  Based on this information, determine if the feedback needs admin review and provide a brief reason for your decision.
  Output ONLY a valid JSON document conforming to the SafeBrowsingFeedbackOutputSchema.
`,
});

const safeBrowsingFeedbackFlow = ai.defineFlow(
  {
    name: 'safeBrowsingFeedbackFlow',
    inputSchema: SafeBrowsingFeedbackInputSchema,
    outputSchema: SafeBrowsingFeedbackOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
