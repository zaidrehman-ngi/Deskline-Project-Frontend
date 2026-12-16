"use server";

import { refresh } from "next/cache";
import { ApiError } from "@/lib/api-client";
import { createComment } from "@/services/comments.service";

export type CommentActionResult = {
  error?: string;
};

const MAX_COMMENT_LENGTH = 2000;

export async function addComment(
  ticketId: string,
  body: string,
): Promise<CommentActionResult> {
  const text = body.trim();

  if (!text) {
    return { error: "Comment cannot be empty." };
  }

  if (text.length > MAX_COMMENT_LENGTH) {
    return {
      error: `Comment must be ${MAX_COMMENT_LENGTH} characters or fewer.`,
    };
  }

  try {
    await createComment(ticketId, text);
  } catch (error) {
    if (error instanceof ApiError) {
      return { error: error.message };
    }
    return { error: "Could not add the comment. Please try again." };
  }

  refresh();
  return {};
}
