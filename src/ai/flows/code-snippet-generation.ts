'use server';
/**
 * @fileOverview A Genkit flow for generating Firebase code snippets.
 *
 * - generateCodeSnippet - A function that handles the code snippet generation process.
 * - CodeSnippetGenerationInput - The input type for the generateCodeSnippet function.
 * - CodeSnippetGenerationOutput - The return type for the generateCodeSnippet function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Input Schema
const CodeSnippetGenerationInputSchema = z.object({
  taskDescription: z
    .string()
    .describe(
      'A description of the Firebase task, e.g., "upload image to storage", "query Firestore for user data".'
    ),
  language: z
    .string()
    .describe(
      'The programming language for the code snippet, e.g., "JavaScript", "Python", "Dart/Flutter", "Kotlin/Android", "Swift/iOS".'
    ),
});
export type CodeSnippetGenerationInput = z.infer<
  typeof CodeSnippetGenerationInputSchema
>;

// Output Schema - The output is expected to be a string containing the markdown code block.
const CodeSnippetGenerationOutputSchema = z
  .string()
  .describe(
    'The generated code snippet for the specified Firebase task and language, wrapped in a markdown code block.'
  );
export type CodeSnippetGenerationOutput = z.infer<
  typeof CodeSnippetGenerationOutputSchema
>;

// Wrapper function to be called from the client
export async function generateCodeSnippet(
  input: CodeSnippetGenerationInput
): Promise<CodeSnippetGenerationOutput> {
  return codeSnippetGenerationFlow(input);
}

// Prompt definition
const codeSnippetGenerationPrompt = ai.definePrompt({
  name: 'codeSnippetGenerationPrompt',
  input: {schema: CodeSnippetGenerationInputSchema},
  output: {schema: CodeSnippetGenerationOutputSchema},
  prompt: `You are an expert Firebase developer assistant. Your task is to generate a code snippet for a given Firebase task in a specified programming language.
Ensure the code is correct, idiomatic for the language, and directly addresses the task.
Only provide the code snippet, wrapped in markdown code blocks. Do not include any additional explanations or text outside the code block.

Example:
Firebase Task: Upload image to storage
Programming Language: JavaScript

Output:
\`\`\`javascript
// Firebase Storage code for uploading an image
import { getStorage, ref, uploadBytes } from "firebase/storage";

const storage = getStorage();
const storageRef = ref(storage, 'images/my-image.jpg');

const file = /* ... get your file object ... */; // Replace with actual file input

uploadBytes(storageRef, file).then((snapshot) => {
  console.log('Uploaded a blob or file!');
});
\`\`\`

Now, generate the code snippet for the following:
Firebase Task: {{{taskDescription}}}
Programming Language: {{{language}}}`,
});

// Flow definition
const codeSnippetGenerationFlow = ai.defineFlow(
  {
    name: 'codeSnippetGenerationFlow',
    inputSchema: CodeSnippetGenerationInputSchema,
    outputSchema: CodeSnippetGenerationOutputSchema,
  },
  async input => {
    const {output} = await codeSnippetGenerationPrompt(input);
    return output!;
  }
);
