
'use server';
/**
 * @fileOverview An AI-powered idea refinement tool for young social entrepreneurs.
 *
 * - refineIdea - A function that analyzes a project idea and provides suggestions for improvement.
 * - RefineIdeaInput - The input type for the refineIdea function.
 * - RefineIdeaOutput - The return type for the refineIdea function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RefineIdeaInputSchema = z.object({
  ideaDescription: z
    .string()
    .describe('A detailed description of the social venture idea.'),
  targetAudience: z
    .string()
    .describe('Description of the target audience for the venture.'),
  problemStatement: z
    .string()
    .describe('The problem that the venture aims to solve.'),
});
export type RefineIdeaInput = z.infer<typeof RefineIdeaInputSchema>;

const RefineIdeaOutputSchema = z.object({
  suggestions: z
    .string()
    .describe('Suggestions for improving the social venture idea.'),
  potentialProblems: z
    .string()
    .describe('Potential problems that the venture might face.'),
  resources: z
    .string()
    .describe('Relevant resources to help develop the business model.'),
});
export type RefineIdeaOutput = z.infer<typeof RefineIdeaOutputSchema>;

export async function refineIdea(input: RefineIdeaInput): Promise<RefineIdeaOutput> {
  return refineIdeaFlow(input);
}

const prompt = ai.definePrompt({
  name: 'refineIdeaPrompt',
  input: {schema: RefineIdeaInputSchema},
  output: {schema: RefineIdeaOutputSchema},
  prompt: `You are an AI-powered tool that analyzes social venture ideas from young entrepreneurs and provides suggestions for improvement, identifies potential problems, and suggests relevant resources.

  Analyze the following social venture idea:

  Idea Description: {{{ideaDescription}}}
  Target Audience: {{{targetAudience}}}
  Problem Statement: {{{problemStatement}}}

  Provide actionable suggestions for improvement, identify potential problems the venture might face, and suggest resources that can help the entrepreneur develop a sustainable business model. Focus on innovative, mission-driven approaches.
  `,
});

const refineIdeaFlow = ai.defineFlow(
  {
    name: 'refineIdeaFlow',
    inputSchema: RefineIdeaInputSchema,
    outputSchema: RefineIdeaOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
