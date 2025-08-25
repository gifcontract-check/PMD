// This file uses server-side code.
'use server';

/**
 * @fileOverview Provides personalized course recommendations based on user's goals and experience.
 *
 * - getCourseRecommendation - A function that takes user input and returns a course recommendation.
 * - CourseAdvisorInput - The input type for the getCourseRecommendation function.
 * - CourseAdvisorOutput - The return type for the getCourseRecommendation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CourseAdvisorInputSchema = z.object({
  goals: z
    .string()
    .describe('The users goals, e.g. what do they want to achieve?'),
  experience: z
    .string()
    .describe('The users current experience level in the field.'),
});
export type CourseAdvisorInput = z.infer<typeof CourseAdvisorInputSchema>;

const CourseAdvisorOutputSchema = z.object({
  courseRecommendation: z
    .string()
    .describe('The name of the recommended course for the user.'),
  reason: z.string().describe('The reason for recommending this course.'),
});
export type CourseAdvisorOutput = z.infer<typeof CourseAdvisorOutputSchema>;

export async function getCourseRecommendation(
  input: CourseAdvisorInput
): Promise<CourseAdvisorOutput> {
  return courseAdvisorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'courseAdvisorPrompt',
  input: {schema: CourseAdvisorInputSchema},
  output: {schema: CourseAdvisorOutputSchema},
  prompt: `You are an expert course advisor for Paul Marketing Digital.

  Based on the user's goals and experience, recommend one of the following courses:

  *   0€ Course
  *   49.99€ Course
  *   20€ Course
  *   5€ Course
  *   19.99€ Course

  Explain why you are recommending this course to the user.

  Goals: {{{goals}}}
  Experience: {{{experience}}}
  `,
});

const courseAdvisorFlow = ai.defineFlow(
  {
    name: 'courseAdvisorFlow',
    inputSchema: CourseAdvisorInputSchema,
    outputSchema: CourseAdvisorOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
