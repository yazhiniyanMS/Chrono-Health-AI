'use server';

/**
 * @fileOverview Generates an initial text description of a digital twin based on user-provided data.
 *
 * - generateInitialTwinDescription - A function that generates the initial twin description.
 * - GenerateInitialTwinDescriptionInput - The input type for the generateInitialTwinDescription function.
 * - GenerateInitialTwinDescriptionOutput - The return type for the generateInitialTwinDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateInitialTwinDescriptionInputSchema = z.object({
  age: z.number().describe('The age of the user.'),
  habits: z.string().describe('The habits of the user (e.g., smoking, exercise).'),
  medicalHistory: z.string().describe('The medical history of the user.'),
  geneticInputs: z.string().describe('The genetic information of the user.'),
});
export type GenerateInitialTwinDescriptionInput = z.infer<typeof GenerateInitialTwinDescriptionInputSchema>;

const GenerateInitialTwinDescriptionOutputSchema = z.object({
  twinDescription: z.string().describe('A description of the digital twin.'),
});
export type GenerateInitialTwinDescriptionOutput = z.infer<typeof GenerateInitialTwinDescriptionOutputSchema>;

export async function generateInitialTwinDescription(
  input: GenerateInitialTwinDescriptionInput
): Promise<GenerateInitialTwinDescriptionOutput> {
  return generateInitialTwinDescriptionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateInitialTwinDescriptionPrompt',
  input: {schema: GenerateInitialTwinDescriptionInputSchema},
  output: {schema: GenerateInitialTwinDescriptionOutputSchema},
  prompt: `You are an expert in creating concise and informative descriptions of digital twins based on user data.

  Generate a description of the digital twin based on the following information:
  Age: {{{age}}}
  Habits: {{{habits}}}
  Medical History: {{{medicalHistory}}}
  Genetic Inputs: {{{geneticInputs}}}

  The description should summarize the initial state of the user's health profile.
  `,
});

const generateInitialTwinDescriptionFlow = ai.defineFlow(
  {
    name: 'generateInitialTwinDescriptionFlow',
    inputSchema: GenerateInitialTwinDescriptionInputSchema,
    outputSchema: GenerateInitialTwinDescriptionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
