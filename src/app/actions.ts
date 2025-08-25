'use server';

import { getCourseRecommendation, type CourseAdvisorInput } from '@/ai/flows/course-advisor';
import { z } from 'zod';

const formSchema = z.object({
  goals: z.string().min(10, { message: 'Veuillez décrire vos objectifs avec au moins 10 caractères.' }),
  experience: z.string({ required_error: "Veuillez sélectionner votre niveau d'expérience." }).min(1, { message: "Veuillez sélectionner votre niveau d'expérience." }),
});

export async function getRecommendationAction(values: CourseAdvisorInput) {
  const validatedFields = formSchema.safeParse(values);

  if (!validatedFields.success) {
    const errorMessages = validatedFields.error.issues.map(issue => issue.message).join(' ');
    return { error: `Entrée invalide: ${errorMessages}` };
  }

  try {
    const recommendation = await getCourseRecommendation(validatedFields.data);
    return { data: recommendation };
  } catch (error) {
    console.error(error);
    return { error: 'Une erreur est survenue lors de la communication avec notre service IA. Veuillez réessayer.' };
  }
}
