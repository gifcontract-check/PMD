'use server';

import { getRevenueEstimation, type RevenueEstimatorInput } from '@/ai/flows/revenue-estimator';
import { z } from 'zod';

const formSchema = z.object({
  hours: z.number().min(1).max(40),
});

export async function getRevenueEstimationAction(values: RevenueEstimatorInput) {
  const validatedFields = formSchema.safeParse(values);

  if (!validatedFields.success) {
    const errorMessages = validatedFields.error.issues.map(issue => issue.message).join(' ');
    return { error: `Entrée invalide: ${errorMessages}` };
  }

  try {
    const estimation = await getRevenueEstimation(validatedFields.data);
    return { data: estimation };
  } catch (error) {
    console.error(error);
    return { error: 'Une erreur est survenue lors de la communication avec notre service IA. Veuillez réessayer.' };
  }
}
