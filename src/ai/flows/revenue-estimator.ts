'use server';
/**
 * @fileOverview Provides a potential revenue estimation based on user's time investment.
 *
 * - getRevenueEstimation - A function that takes user input and returns a revenue estimation.
 * - RevenueEstimatorInput - The input type for the getRevenueEstimation function.
 * - RevenueEstimatorOutput - The return type for the getRevenueEstimation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RevenueEstimatorInputSchema = z.object({
  hours: z
    .number()
    .describe('The number of hours the user is willing to invest per week.'),
});
export type RevenueEstimatorInput = z.infer<
  typeof RevenueEstimatorInputSchema
>;

const RevenueEstimatorOutputSchema = z.object({
  potentialRevenue: z
    .string()
    .describe(
      'A potential monthly revenue range, e.g., "100€ - 300€".'
    ),
  explanation: z
    .string()
    .describe(
      'A brief, encouraging explanation for the revenue estimation, highlighting that consistency is key.'
    ),
});
export type RevenueEstimatorOutput = z.infer<
  typeof RevenueEstimatorOutputSchema
>;

export async function getRevenueEstimation(
  input: RevenueEstimatorInput
): Promise<RevenueEstimatorOutput> {
  return revenueEstimatorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'revenueEstimatorPrompt',
  input: {schema: RevenueEstimatorInputSchema},
  output: {schema: RevenueEstimatorOutputSchema},
  prompt: `You are a business coach for "Paul Marketing Digital". Your role is to provide a realistic but motivating estimation of potential monthly revenue for a user starting an online business.

The user will provide the number of hours they are willing to invest per week.

Based on the hours provided, you must estimate a potential monthly revenue range. The estimation should be conservative for fewer hours and grow reasonably as the hours increase.

- For 1-5 hours/week: Revenue should be very modest, like "0€ - 50€". Focus on building foundations.
- For 5-10 hours/week: A small side income, like "50€ - 250€".
- For 10-20 hours/week: A more significant side income, like "250€ - 800€".
- For 20-30 hours/week: Potential to become a primary income source, like "800€ - 2000€".
- For 30-40 hours/week: Full-time potential, like "2000€ - 4500€".

Your explanation should always be encouraging and emphasize that these are estimations. Mention that results depend on the chosen business model, the effort, and consistency. Avoid making unrealistic promises.

The tone should be professional, positive, and motivating.

User's weekly hours: {{{hours}}}
`,
});

const revenueEstimatorFlow = ai.defineFlow(
  {
    name: 'revenueEstimatorFlow',
    inputSchema: RevenueEstimatorInputSchema,
    outputSchema: RevenueEstimatorOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
