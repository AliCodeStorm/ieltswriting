'use server';
/**
 * @fileOverview AI flow to highlight and fix common errors made by Pakistani candidates.
 *
 * - highlightAndFixCommonErrors - A function that takes text and suggests improvements.
 * - HighlightAndFixCommonErrorsInput - The input type for the function.
 * - HighlightAndFixCommonErrorsOutput - The return type for the function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const HighlightAndFixCommonErrorsInputSchema = z.object({
  text: z.string().describe('The text to be analyzed and improved.'),
  taskType: z
    .enum(['Task 1', 'Task 2'])
    .describe('The type of IELTS task (Task 1 or Task 2).'),
});

export type HighlightAndFixCommonErrorsInput = z.infer<
  typeof HighlightAndFixCommonErrorsInputSchema
>;

const HighlightAndFixCommonErrorsOutputSchema = z.object({
  highlightedText: z
    .string()
    .describe('The text with common errors highlighted.'),
  suggestedFixes: z.array(
    z.object({
      error: z.string().describe('The common error found.'),
      fix: z.string().describe('The suggested correction for the error.'),
      location: z
        .string()
        .describe('The location of the error in the text.'),
    })
  ),
});

export type HighlightAndFixCommonErrorsOutput = z.infer<
  typeof HighlightAndFixCommonErrorsOutputSchema
>;

export async function highlightAndFixCommonErrors(
  input: HighlightAndFixCommonErrorsInput
): Promise<HighlightAndFixCommonErrorsOutput> {
  return highlightAndFixCommonErrorsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'highlightAndFixCommonErrorsPrompt',
  input: {schema: HighlightAndFixCommonErrorsInputSchema},
  output: {schema: HighlightAndFixCommonErrorsOutputSchema},
  prompt: `You are an expert IELTS tutor familiar with common errors made by Pakistani candidates in IELTS Writing {{taskType}}. Analyze the following text and identify common errors. Suggest fixes for these errors.

Text: {{{text}}}

Output the text with errors highlighted and provide a list of suggested fixes in JSON format:
{
  "highlightedText": "The text with common errors highlighted.",
  "suggestedFixes": [
    {
      "error": "The common error found.",
      "fix": "The suggested correction for the error.",
      "location": "The location of the error in the text."
    }
  ]
}`,
});

const highlightAndFixCommonErrorsFlow = ai.defineFlow(
  {
    name: 'highlightAndFixCommonErrorsFlow',
    inputSchema: HighlightAndFixCommonErrorsInputSchema,
    outputSchema: HighlightAndFixCommonErrorsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
