
'use server';
/**
 * @fileOverview Provides an AI-powered pitch review tool for young social entrepreneurs.
 *
 * - aiPoweredPitchReview - A function that reviews project proposals, business models, and go-to-market plans.
 * - AIPoweredPitchReviewInput - The input type for the aiPoweredPitchReview function.
 * - AIPoweredPitchReviewOutput - The return type for the aiPoweredPitchReview function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIPoweredPitchReviewInputSchema = z.object({
  projectProposal: z
    .string()
    .describe('The project proposal, business model, and go-to-market plan to be reviewed.'),
});
export type AIPoweredPitchReviewInput = z.infer<typeof AIPoweredPitchReviewInputSchema>;

const AIPoweredPitchReviewOutputSchema = z.object({
  feedback: z.string().describe('The feedback and tips on refining the project proposal.'),
});
export type AIPoweredPitchReviewOutput = z.infer<typeof AIPoweredPitchReviewOutputSchema>;

export async function aiPoweredPitchReview(input: AIPoweredPitchReviewInput): Promise<AIPoweredPitchReviewOutput> {
  return aiPoweredPitchReviewFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiPoweredPitchReviewPrompt',
  input: {schema: AIPoweredPitchReviewInputSchema},
  output: {schema: AIPoweredPitchReviewOutputSchema},
  prompt: `You are an AI-powered pitch review tool designed to help young social entrepreneurs refine their project proposals, business models, and go-to-market plans.

  Please review the following project proposal and provide targeted, automated feedback and tips on how to improve it.

  Project Proposal:
  {{{projectProposal}}}
  `,
});

const aiPoweredPitchReviewFlow = ai.defineFlow(
  {
    name: 'aiPoweredPitchReviewFlow',
    inputSchema: AIPoweredPitchReviewInputSchema,
    outputSchema: AIPoweredPitchReviewOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
