'use server';

import {
  analyzeIELTSWritingTask1,
  type AnalyzeIELTSWritingTask1Input,
} from '@/ai/flows/analyze-ielts-task-1';
import {
  generateIELTStask2Prompt,
  type GenerateIELTStask2PromptInput,
} from '@/ai/flows/generate-ielts-task-2-prompt';
import {
  highlightAndFixCommonErrors,
  type HighlightAndFixCommonErrorsInput,
} from '@/ai/flows/hilight-fix-common-errors';

export async function analyzeTask1Action(data: AnalyzeIELTSWritingTask1Input) {
  try {
    const result = await analyzeIELTSWritingTask1(data);
    return { success: true, data: result };
  } catch (error) {
    console.error('Error in analyzeTask1Action:', error);
    return { success: false, error: 'An error occurred during Task 1 analysis.' };
  }
}

export async function generateTask2Action(data: GenerateIELTStask2PromptInput) {
  try {
    const result = await generateIELTStask2Prompt(data);
    return { success: true, data: result };
  } catch (error) {
    console.error('Error in generateTask2Action:', error);
    return { success: false, error: 'An error occurred during Task 2 generation.' };
  }
}

export async function checkErrorsAction(data: HighlightAndFixCommonErrorsInput) {
  try {
    const result = await highlightAndFixCommonErrors(data);
    return { success: true, data: result };
  } catch (error) {
    console.error('Error in checkErrorsAction:', error);
    return { success: false, error: 'An error occurred during error checking.' };
  }
}
