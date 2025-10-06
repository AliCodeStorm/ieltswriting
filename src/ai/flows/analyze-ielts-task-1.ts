'use server';
/**
 * @fileOverview Analyzes an IELTS Writing Task 1 image prompt, extracts the task,
 * summarizes key data, generates a model answer, and provides personalized feedback.
 *
 * - analyzeIELTSWritingTask1 - A function that handles the IELTS Writing Task 1 analysis.
 * - AnalyzeIELTSWritingTask1Input - The input type for the analyzeIELTSWritingTask1 function.
 * - AnalyzeIELTSWritingTask1Output - The return type for the analyzeIELTSWritingTask1 function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeIELTSWritingTask1InputSchema = z.object({
  imageDataUri: z
    .string()
    .describe(
      "A photo of the IELTS Writing Task 1 prompt, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  userAnswer: z.string().optional().describe("The user's answer to the Task 1 prompt."),
  targetBand: z
    .string()
    .describe('The target IELTS band score (e.g., 6.5, 7.0).'),
});
export type AnalyzeIELTSWritingTask1Input = z.infer<
  typeof AnalyzeIELTSWritingTask1InputSchema
>;

const AnalyzeIELTSWritingTask1OutputSchema = z.object({
  task_text: z.string().describe('The extracted task instruction from the image.'),
  model_answer: z.string().describe('A model answer targeted to the specified band, formatted as Intro:, Overview:, P1:, P2:'),
  band_estimate: z.number().describe('The estimated band score for the model answer or user answer.'),
  band_breakdown: z.object({
    Task_Achievement: z.string().describe('Justification for Task Achievement score.'),
    Coherence_Cohesion: z
      .string()
      .describe('Justification for Coherence & Cohesion score.'),
    Lexical_Resource: z.string().describe('Justification for Lexical Resource score.'),
    Grammatical_Range_Accuracy: z
      .string()
      .describe('Justification for Grammatical Range & Accuracy score.'),
  }).describe('A breakdown of the band scores with justifications.'),
  feedback: z.array(z.string()).describe('Concrete suggestions for improvement.'),
  improvement_plan: z.array(z.string()).describe('Actionable practice tasks.'),
  highlight_phrases: z.array(z.string()).describe('Useful phrases and sentence templates.'),
  common_errors: z
    .array(z.string())
    .describe('Common errors made by Pakistani candidates and how to fix them.'),
  summary_bullets: z
    .array(z.string())
    .optional()
    .describe('Key data points summarized in bullet points.'),
  notes_for_exam_day: z.string().optional().describe('Additional notes for exam day.'),
});
export type AnalyzeIELTSWritingTask1Output = z.infer<
  typeof AnalyzeIELTSWritingTask1OutputSchema
>;

export async function analyzeIELTSWritingTask1(
  input: AnalyzeIELTSWritingTask1Input
): Promise<AnalyzeIELTSWritingTask1Output> {
  return analyzeIELTSWritingTask1Flow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeIELTSWritingTask1Prompt',
  input: {schema: AnalyzeIELTSWritingTask1InputSchema},
  output: {schema: AnalyzeIELTSWritingTask1OutputSchema},
  prompt: `Image: {{media url=imageDataUri}}
Target band: {{targetBand}}
{{#if userAnswer}}User's Answer: {{{userAnswer}}}{{/if}}

Please follow the Task 1 prompt instructions from the System:
1. Extract task_text.
2. {{#if userAnswer}}Analyze the user's answer to provide a band_estimate, band_breakdown, and personalized feedback.{{else}}Generate a model_answer formatted as Intro:, Overview:, P1:, P2: with a word count of 150–190 words, and provide a band_estimate and band_breakdown for it. The response must be a single block of text with each section separated by a newline.{{/if}}
3. Provide a general improvement_plan, highlight_phrases, and common_errors.
4. Return a single JSON with all the required fields. If no user answer was provided, the model_answer should be generated.
`,
});

const analyzeIELTSWritingTask1Flow = ai.defineFlow(
  {
    name: 'analyzeIELTSWritingTask1Flow',
    inputSchema: AnalyzeIELTSWritingTask1InputSchema,
    outputSchema: AnalyzeIELTSWritingTask1OutputSchema,
  },
  async input => {
    const {output} = await prompt({ ...input, });
    return output!;
  }
);
