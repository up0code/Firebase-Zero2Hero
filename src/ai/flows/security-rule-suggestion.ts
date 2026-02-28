'use server';
/**
 * @fileOverview This file implements a Genkit flow for generating Firebase Security Rules
 * based on a description of data structure and access requirements.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SecurityRuleSuggestionInputSchema = z.object({
  dataStructureDescription: z
    .string()
    .describe(
      "A detailed description of the Firebase data structure. Example: Firestore has a users collection with userId documents. There is also a posts collection."
    ),
  accessRequirementsDescription: z
    .string()
    .describe(
      "A detailed description of the access requirements. Example: Users can only read and write their own data."
    ),
});
export type SecurityRuleSuggestionInput = z.infer<
  typeof SecurityRuleSuggestionInputSchema
>;

const SecurityRuleSuggestionOutputSchema = z.object({
  suggestedRules: z
    .string()
    .describe('The generated Firebase Security Rules (Firestore or Storage format).'),
  explanation: z
    .string()
    .describe('A detailed explanation of the generated rules.'),
});
export type SecurityRuleSuggestionOutput = z.infer<
  typeof SecurityRuleSuggestionOutputSchema
>;

export async function securityRuleSuggestion(
  input: SecurityRuleSuggestionInput
): Promise<SecurityRuleSuggestionOutput> {
  return securityRuleSuggestionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'securityRuleSuggestionPrompt',
  input: {schema: SecurityRuleSuggestionInputSchema},
  output: {schema: SecurityRuleSuggestionOutputSchema},
  prompt: `You are an expert in Firebase Security Rules. 

Data Structure: {{{dataStructureDescription}}}
Access Requirements: {{{accessRequirementsDescription}}}

Generate optimal and secure Firebase Security Rules. Provide the rules and a clear explanation.`,
});

const securityRuleSuggestionFlow = ai.defineFlow(
  {
    name: 'securityRuleSuggestionFlow',
    inputSchema: SecurityRuleSuggestionInputSchema,
    outputSchema: SecurityRuleSuggestionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
