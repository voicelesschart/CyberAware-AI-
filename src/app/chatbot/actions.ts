'use server';

import { askCyberGuide as askCyberGuideFlow, type AskCyberGuideInput } from '@/ai/flows/ai-cyber-guide-chatbot';

export async function askCyberGuide(input: AskCyberGuideInput) {
  try {
    const response = await askCyberGuideFlow(input);
    return response;
  } catch (error) {
    console.error('Error in askCyberGuide server action:', error);
    throw new Error('Failed to get response from AI model.');
  }
}
