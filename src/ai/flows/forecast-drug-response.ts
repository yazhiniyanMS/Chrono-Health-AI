'use server';

/**
 * @fileOverview This file defines a Genkit flow for forecasting personalized drug responses years in advance based on a user's digital twin data.
 *
 * - forecastDrugResponse - A function that forecasts personalized drug responses.
 * - ForecastDrugResponseInput - The input type for the forecastDrugResponse function.
 * - ForecastDrugResponseOutput - The return type for the forecastDrugResponse function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ForecastDrugResponseInputSchema = z.object({
  age: z.number().describe('The age of the user.'),
  habits: z.string().describe('The habits of the user (e.g., smoking, exercise).'),
  medicalHistory: z.string().describe('The medical history of the user.'),
  geneticInformation: z.string().describe('The genetic information of the user.'),
  drugName: z.string().describe('The name of the drug to forecast the response for.'),
  yearsInAdvance: z.number().describe('The number of years in advance to forecast the drug response.'),
});
export type ForecastDrugResponseInput = z.infer<typeof ForecastDrugResponseInputSchema>;

const ForecastDrugResponseOutputSchema = z.object({
  forecast: z.string().describe('The forecast of the drug response for the user.'),
});
export type ForecastDrugResponseOutput = z.infer<typeof ForecastDrugResponseOutputSchema>;

export async function forecastDrugResponse(input: ForecastDrugResponseInput): Promise<ForecastDrugResponseOutput> {
  return forecastDrugResponseFlow(input);
}

const prompt = ai.definePrompt({
  name: 'forecastDrugResponsePrompt',
  input: {schema: ForecastDrugResponseInputSchema},
  output: {schema: ForecastDrugResponseOutputSchema},
  prompt: `You are an AI assistant specializing in forecasting personalized drug responses based on a user's digital twin data.

  Based on the user's age: {{{age}}}, habits: {{{habits}}}, medical history: {{{medicalHistory}}}, and genetic information: {{{geneticInformation}}},
  forecast the response to the drug {{{drugName}}} in {{{yearsInAdvance}}} years.
  Provide a detailed forecast explaining the potential effects, side effects, and efficacy of the drug for this specific user.
  Consider any relevant interactions between the drug and the user's existing conditions or genetic predispositions.
  Return the forecast in a clear and concise manner.
  `,
});

const forecastDrugResponseFlow = ai.defineFlow(
  {
    name: 'forecastDrugResponseFlow',
    inputSchema: ForecastDrugResponseInputSchema,
    outputSchema: ForecastDrugResponseOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
