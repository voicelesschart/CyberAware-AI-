'use server';

import { ai } from '@/ai/genkit';
import { z } from 'zod';

const ScanUrlInputSchema = z.object({
  urlToScan: z.string().url(),
});

const ScanUrlOutputSchema = z.object({
  status: z.enum(['Safe', 'Suspicious', 'Malicious']),
  reason: z.string(),
});

export type ScanUrlInput = z.infer<typeof ScanUrlInputSchema>;
export type ScanUrlOutput = z.infer<typeof ScanUrlOutputSchema>;

export async function scanUrlFlow(input: ScanUrlInput): Promise<ScanUrlOutput> {
  const result = await scanUrlAnalysisFlow(input);
  return result;
}

const scanUrlAnalysisFlow = ai.defineFlow(
  {
    name: 'scanUrlFlow',
    inputSchema: ScanUrlInputSchema,
    outputSchema: ScanUrlOutputSchema,
  },
  async ({ urlToScan }) => {
    const llmResponse = await ai.generate({
      model: 'gemini-1.5-flash-latest',
      prompt: `Analyze the following URL for potential security risks like phishing or malware. Consider these factors:
        - Does it use HTTPS?
        - Does it contain suspicious keywords (e.g., 'login', 'verify', 'bank', 'update', 'secure', 'password', 'account')?
        - Is the URL unusually long (over 100 characters)?
        - Does it have a high number of subdomains (more than 3 dots)?
        - Does the domain name look like it is impersonating a well-known brand (e.g., 'go0gle.com')?

        URL to analyze: "${urlToScan}"

        Based on your analysis, provide a "status" ('Safe', 'Suspicious', or 'Malicious') and a "reason" for your conclusion.
        The reason should be a single, concise sentence explaining the primary risk factor. If it is safe, say so.
        `,
      output: {
        format: 'json',
        schema: ScanUrlOutputSchema,
      },
      config: {
        temperature: 0.1, // Low temperature for deterministic analysis
      },
    });

    return llmResponse.output!;
  }
);
