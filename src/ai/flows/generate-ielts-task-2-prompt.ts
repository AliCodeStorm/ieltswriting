'use server';
/**
 * @fileOverview Generates an IELTS Task 2 prompt based on a user-selected topic, along with a model answer, essay plan, and vocabulary bank.
 *
 * - generateIELTSSTask2Prompt - A function that generates IELTS Task 2 content.
 * - GenerateIELTStask2PromptInput - The input type for the generateIELTSSTask2Prompt function.
 * - GenerateIELTStask2PromptOutput - The return type for the generateIELTSSTask2Prompt function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateIELTStask2PromptInputSchema = z.object({
  question: z.string().describe('The IELTS Task 2 question statement.'),
  userAnswer: z.string().optional().describe("The user's answer to the Task 2 prompt."),
  targetBand: z.string().describe('The target band for the model answer (e.g., 6.5, 7.0).'),
});
export type GenerateIELTStask2PromptInput = z.infer<typeof GenerateIELTStask2PromptInputSchema>;

const GenerateIELTStask2PromptOutputSchema = z.object({
  task_text: z.string().describe('The generated IELTS Task 2 prompt.'),
  model_answer: z.string().describe('A model answer for the generated prompt, formatted as Intro+Thesis:, P1+Example:, P2+Example:, Conclusion:'),
  band_estimate: z.number().describe('The estimated band score for the model answer or user answer.'),
  band_breakdown: z.object({
    Task_Response: z.string().describe('Justification for the Task Response score.'),
    Coherence_Cohesion: z.string().describe('Justification for the Coherence & Cohesion score.'),
    Lexical_Resource: z.string().describe('Justification for the Lexical Resource score.'),
    Grammatical_Range_Accuracy: z
      .string()
      .describe('Justification for the Grammatical Range & Accuracy score.'),
  }).describe('Breakdown of the band score.'),
  feedback: z.array(z.string()).describe('Actionable feedback for improving the essay.'),
  essay_plan: z.string().describe('An essay plan with introduction, body paragraphs, and conclusion.'),
  vocab_bank: z.array(z.string()).describe('A vocabulary bank with higher-band lexical items.'),
  common_errors: z.array(z.string()).describe('Common errors Pakistani students make on this essay type, and quick fixes.'),
});
export type GenerateIELTStask2PromptOutput = z.infer<typeof GenerateIELTStask2PromptOutputSchema>;

export async function generateIELTStask2Prompt(input: GenerateIELTStask2PromptInput): Promise<GenerateIELTStask2PromptOutput> {
  return generateIELTStask2PromptFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateIELTStask2PromptPrompt',
  input: {schema: GenerateIELTStask2PromptInputSchema},
  output: {schema: GenerateIELTStask2PromptOutputSchema},
  prompt: `Question: {{{question}}}
Target band: {{{targetBand}}}
{{#if userAnswer}}User's Answer: {{{userAnswer}}}{{/if}}

Please follow the Task 2 prompt instructions from the System:
1. Use the provided question as the task_text.
2. {{#if userAnswer}}Analyze the user's answer to provide a band_estimate, band_breakdown, and personalized feedback. Also provide a model_answer.{{else}}Generate a model_answer formatted as Intro+Thesis:, P1+Example:, P2+Example:, Conclusion: with a word count of 250–280 words, and provide a band_estimate and band_breakdown for it. The response must be a single block of text with each section separated by a newline.{{/if}}
3. Provide a general essay_plan, vocab_bank, and common_errors.
4. Return a single JSON with all the required fields.
`,
});

const generateIELTStask2PromptFlow = ai.defineFlow(
  {
    name: 'generateIELTStask2PromptFlow',
    inputSchema: GenerateIELTStask2PromptInputSchema,
    outputSchema: GenerateIELTStask2PromptOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
