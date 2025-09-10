
"use server";

import { aiPoweredPitchReview, type AIPoweredPitchReviewInput } from "@/ai/flows/ai-powered-pitch-review";
import { z } from "zod";

const PitchReviewInputSchema = z.object({
  projectProposal: z.string().min(50, "Your project proposal should be at least 50 characters long to provide a meaningful review."),
});

export async function pitchReviewAction(input: AIPoweredPitchReviewInput) {
  const parsedInput = PitchReviewInputSchema.safeParse(input);

  if (!parsedInput.success) {
    throw new Error(parsedInput.error.errors.map(e => e.message).join('\n'));
  }

  try {
    const result = await aiPoweredPitchReview(parsedInput.data);
    return result;
  } catch (error) {
    console.error("Error in pitchReviewAction:", error);
    throw new Error("An unexpected error occurred while reviewing your pitch. Please try again later.");
  }
}
