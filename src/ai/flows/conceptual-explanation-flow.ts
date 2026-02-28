'use server';
/**
 * @fileOverview This file defines a Genkit flow for providing clear, concise, and easy-to-understand explanations
 * of complex Firebase concepts based on user questions.
 *
 * - getConceptualExplanation - A function that handles the conceptual explanation process.
 * - ConceptualExplanationInput - The input type for the getConceptualExplanation function.
 * - ConceptualExplanationOutput - The return type for the getConceptualExplanation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ConceptualExplanationInputSchema = z.object({
  question: z
    .string()
    .describe('The Firebase concept or question the user wants an explanation for.'),
});
export type ConceptualExplanationInput = z.infer<typeof ConceptualExplanationInputSchema>;

const ConceptualExplanationOutputSchema = z
  .string()
  .describe('A clear, concise, and easy-to-understand explanation of the Firebase concept.');
export type ConceptualExplanationOutput = z.infer<typeof ConceptualExplanationOutputSchema>;

export async function getConceptualExplanation(
  input: ConceptualExplanationInput
): Promise<ConceptualExplanationOutput> {
  return conceptualExplanationFlow(input);
}

const conceptualExplanationPrompt = ai.definePrompt({
  name: 'conceptualExplanationPrompt',
  input: {schema: ConceptualExplanationInputSchema},
  output: {schema: ConceptualExplanationOutputSchema},
  prompt: `You are an expert Firebase educator and developer. Your goal is to provide clear, concise, and easy-to-understand explanations of complex Firebase concepts.

The user has asked the following question about Firebase:
"{{{question}}}"

Please provide a detailed yet simple explanation. Use analogies if helpful. Keep the explanation to a maximum of 3-4 paragraphs.`,
});

const conceptualExplanationFlow = ai.defineFlow(
  {
    name: 'conceptualExplanationFlow',
    inputSchema: ConceptualExplanationInputSchema,
    outputSchema: ConceptualExplanationOutputSchema,
  },
  async input => {
    const {text} = await conceptualExplanationPrompt(input);
    if (!text) {
      throw new Error('Failed to get explanation from AI model.');
    }
    return text;
  }
);
