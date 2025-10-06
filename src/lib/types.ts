import type { AnalyzeIELTSWritingTask1Output } from '@/ai/flows/analyze-ielts-task-1';
import type { GenerateIELTStask2PromptOutput } from '@/ai/flows/generate-ielts-task-2-prompt';
import type { HighlightAndFixCommonErrorsOutput } from '@/ai/flows/hilight-fix-common-errors';

export type Task1Result = AnalyzeIELTSWritingTask1Output;
export type Task2Result = GenerateIELTStask2PromptOutput;
export type ErrorCheckResult = HighlightAndFixCommonErrorsOutput;
