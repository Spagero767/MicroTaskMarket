'use server';
/**
 * @fileOverview An AI-powered dispute resolution system for the MicroTask Market.
 *
 * - resolveDispute - A function that analyzes evidence and determines a fair outcome.
 * - ResolveDisputeInput - The input type for the resolveDispute function.
 * - ResolveDisputeOutput - The return type for the resolveDispute function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ResolveDisputeInputSchema = z.object({
  taskPosterEvidence: z
    .string()
    .describe('Evidence submitted by the task poster.'),
  workerEvidence: z
    .string()
    .describe('Evidence submitted by the worker.'),
  taskDescription: z.string().describe('The description of the task.'),
  agreedUponTerms: z.string().describe('The agreed upon terms for the task.'),
});
export type ResolveDisputeInput = z.infer<typeof ResolveDisputeInputSchema>;

const ResolveDisputeOutputSchema = z.object({
  outcome: z
    .string()
    .describe(
      'The AI-determined outcome of the dispute, including who is at fault and how funds should be distributed.'
    ),
  reasoning: z
    .string()
    .describe('The AI’s reasoning for the determined outcome.'),
});
export type ResolveDisputeOutput = z.infer<typeof ResolveDisputeOutputSchema>;

export async function resolveDispute(
  input: ResolveDisputeInput
): Promise<ResolveDisputeOutput> {
  return resolveDisputeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'resolveDisputePrompt',
  input: {schema: ResolveDisputeInputSchema},
  output: {schema: ResolveDisputeOutputSchema},
  prompt: `You are an AI-powered dispute resolution system for a micro-task marketplace.

You will analyze the evidence submitted by both the task poster and the worker to determine a fair outcome.
Consider the task description, agreed-upon terms, and submitted evidence from both parties.

Task Description: {{{taskDescription}}}
Agreed Upon Terms: {{{agreedUponTerms}}}
Task Poster Evidence: {{{taskPosterEvidence}}}
Worker Evidence: {{{workerEvidence}}}

Based on the information provided, determine who is at fault and how funds should be distributed.
Provide a clear outcome and reasoning for your decision.

Outcome:
Reasoning: `,
});

const resolveDisputeFlow = ai.defineFlow(
  {
    name: 'resolveDisputeFlow',
    inputSchema: ResolveDisputeInputSchema,
    outputSchema: ResolveDisputeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
