
"use server";

import { refineIdea, type RefineIdeaInput } from "@/ai/flows/ai-powered-idea-refinement";
import { z } from "zod";

const RefineIdeaInputSchema = z.object({
  ideaDescription: z.string().min(10, "Please provide a more detailed idea description."),
  targetAudience: z.string().min(10, "Please describe your target audience in more detail."),
  problemStatement: z.string().min(10, "Please elaborate on the problem you're trying to solve."),
});


export async function refineIdeaAction(input: RefineIdeaInput) {
    const parsedInput = RefineIdeaInputSchema.safeParse(input);

    if (!parsedInput.success) {
        throw new Error(parsedInput.error.errors.map(e => e.message).join('\n'));
    }
    
    try {
        const result = await refineIdea(parsedInput.data);
        return result;
    } catch (error) {
        console.error("Error in refineIdeaAction:", error);
        throw new Error("An unexpected error occurred while refining your idea. Please try again later.");
    }
}
