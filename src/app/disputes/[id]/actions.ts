'use server';

import { resolveDispute, ResolveDisputeInput } from '@/ai/flows/ai-dispute-resolution';
import { z } from 'zod';

const FormSchema = z.object({
  taskDescription: z.string(),
  agreedUponTerms: z.string(),
  taskPosterEvidence: z.string().min(10, 'Poster evidence must be at least 10 characters.'),
  workerEvidence: z.string().min(10, 'Worker evidence must be at least 10 characters.'),
});

export type FormState = {
  message: string;
  errors?: {
    taskPosterEvidence?: string[];
    workerEvidence?: string[];
  };
  outcome?: {
    outcome: string;
    reasoning: string;
  };
};

export async function handleDispute(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = FormSchema.safeParse({
    taskDescription: formData.get('taskDescription'),
    agreedUponTerms: formData.get('agreedUponTerms'),
    taskPosterEvidence: formData.get('taskPosterEvidence'),
    workerEvidence: formData.get('workerEvidence'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Validation failed. Please check your inputs.',
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    const aiInput: ResolveDisputeInput = validatedFields.data;
    const result = await resolveDispute(aiInput);

    return {
      message: 'Dispute resolved successfully.',
      outcome: result,
    };
  } catch (error) {
    console.error('AI dispute resolution failed:', error);
    return {
      message: 'An error occurred while resolving the dispute. Please try again.',
    };
  }
}
