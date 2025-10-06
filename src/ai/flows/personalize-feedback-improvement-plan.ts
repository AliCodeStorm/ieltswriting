'use server';
/**
 * @fileOverview A flow that personalizes feedback and provides an improvement plan with practice tasks.
 *
 * - personalizeFeedbackAndImprovementPlan - A function that generates tailored feedback and an improvement plan.
 * - PersonalizeFeedbackAndImprovementPlanInput - The input type for the personalizeFeedbackAndImprovementPlan function.
 * - PersonalizeFeedbackAndImprovementPlanOutput - The return type for the personalizeFeedbackAndImprovementPlan function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizeFeedbackAndImprovementPlanInputSchema = z.object({
  taskText: z.string().describe('The text of the IELTS task.'),
  modelAnswer: z.string().describe('The model answer for the task.'),
  bandEstimate: z.number().describe('The estimated band score for the model answer.'),
  bandBreakdown: z.record(z.string(), z.string()).describe('A breakdown of the band score into Task Achievement, Coherence & Cohesion, Lexical Resource, and Grammatical Range & Accuracy, with justifications for each.'),
  targetBand: z.number().describe('The target band score.'),
  commonErrors: z.string().describe('Common errors made by Pakistani candidates on this type of task, and how to fix them.'),
});
export type PersonalizeFeedbackAndImprovementPlanInput = z.infer<typeof PersonalizeFeedbackAndImprovementPlanInputSchema>;

const PersonalizeFeedbackAndImprovementPlanOutputSchema = z.object({
  feedback: z.array(z.string()).describe('Concrete suggestions the candidate can apply to their own answer, each short and actionable.'),
  improvementPlan: z.array(z.string()).describe('A list of steps with practice tasks.'),
  highlightPhrases: z.array(z.string()).describe('Useful phrases and sentence templates suitable for Pakistani test-takers.'),
  notesForExamDay: z.string().describe('Notes for exam day.'),
});
export type PersonalizeFeedbackAndImprovementPlanOutput = z.infer<typeof PersonalizeFeedbackAndImprovementPlanOutputSchema>;

export async function personalizeFeedbackAndImprovementPlan(input: PersonalizeFeedbackAndImprovementPlanInput): Promise<PersonalizeFeedbackAndImprovementPlanOutput> {
  return personalizeFeedbackAndImprovementPlanFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizeFeedbackAndImprovementPlanPrompt',
  input: {schema: PersonalizeFeedbackAndImprovementPlanInputSchema},
  output: {schema: PersonalizeFeedbackAndImprovementPlanOutputSchema},
  prompt: `You are an expert IELTS examiner and tutor specializing in providing personalized feedback and improvement plans to help candidates achieve their target band scores.

  Based on the following information, provide tailored feedback and an improvement plan:

  Task Text: {{{taskText}}}
  Model Answer: {{{modelAnswer}}}
  Band Estimate: {{{bandEstimate}}}
  Band Breakdown: {{#each bandBreakdown}}{{{@key}}}: {{{this}}}
  {{/each}}
  Target Band: {{{targetBand}}}
  Common Errors: {{{commonErrors}}}

  Instructions:
  1.  Provide 6-8 concrete suggestions in the \"feedback\" array that the candidate can apply to their own answer, each short and actionable.
  2.  Provide an \"improvement_plan\" array that lists 5 steps with practice tasks.
  3.  Provide \"highlight_phrases\" array: 10 useful phrases and sentence templates suitable for Pakistan test-takers (formal registers, linking phrases, comparative phrases).
  4.  Provide \"notes_for_exam_day\": specific time management strategies, minimum word targets, and reminder of checks to perform.
`,
});

const personalizeFeedbackAndImprovementPlanFlow = ai.defineFlow(
  {
    name: 'personalizeFeedbackAndImprovementPlanFlow',
    inputSchema: PersonalizeFeedbackAndImprovementPlanInputSchema,
    outputSchema: PersonalizeFeedbackAndImprovementPlanOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
