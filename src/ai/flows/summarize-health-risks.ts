'use server';

/**
 * @fileOverview Summarizes the most significant potential health risks identified in the predictive simulations.
 *
 * - summarizeHealthRisks - A function that summarizes the potential health risks.
 * - SummarizeHealthRisksInput - The input type for the summarizeHealthRisks function.
 * - SummarizeHealthRisksOutput - The return type for the summarizeHealthRisks function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeHealthRisksInputSchema = z.object({
  healthTimeline: z
    .string()
    .describe(
      'A health timeline containing potential risks and predictive simulations.'
    ),
});
export type SummarizeHealthRisksInput = z.infer<
  typeof SummarizeHealthRisksInputSchema
>;

const SummarizeHealthRisksOutputSchema = z.object({
  summary: z.string().describe(
    'A summary of the most significant potential health risks identified in the health timeline.'
  ),
});
export type SummarizeHealthRisksOutput = z.infer<
  typeof SummarizeHealthRisksOutputSchema
>;

export async function summarizeHealthRisks(
  input: SummarizeHealthRisksInput
): Promise<SummarizeHealthRisksOutput> {
  return summarizeHealthRisksFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeHealthRisksPrompt',
  input: {schema: SummarizeHealthRisksInputSchema},
  output: {schema: SummarizeHealthRisksOutputSchema},
  prompt: `You are an AI health assistant. Your goal is to summarize the health risks.

  Health Timeline: {{{healthTimeline}}}

  Summary:`,
});

const summarizeHealthRisksFlow = ai.defineFlow(
  {
    name: 'summarizeHealthRisksFlow',
    inputSchema: SummarizeHealthRisksInputSchema,
    outputSchema: SummarizeHealthRisksOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
