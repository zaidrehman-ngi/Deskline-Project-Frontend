"use server";

import { ApiError } from "@/lib/api-client";
import { askAssistant } from "@/services/assistant.service";

export type AskResult = { answer: string } | { error: string };

const MAX_QUESTION_LENGTH = 500;

export async function ask(question: string): Promise<AskResult> {
  const text = question.trim();

  if (!text) {
    return { error: "Please type a question." };
  }

  if (text.length > MAX_QUESTION_LENGTH) {
    return {
      error: `Questions must be ${MAX_QUESTION_LENGTH} characters or fewer.`,
    };
  }

  try {
    return { answer: await askAssistant(text) };
  } catch (error) {
    if (error instanceof ApiError) {
      return { error: error.message };
    }
    return { error: "The assistant could not be reached. Please try again." };
  }
}
