"use client";

import { useActionState, useState } from "react";
import { addComment, type CommentActionResult } from "@/actions/comments";

type CommentFormProps = {
  ticketId: string;
};

const MAX_LENGTH = 2000;

export default function CommentForm({ ticketId }: CommentFormProps) {
  const [body, setBody] = useState("");

  const [state, formAction, isPending] = useActionState(
    async (_previous: CommentActionResult, formData: FormData) => {
      const result = await addComment(
        ticketId,
        String(formData.get("body") ?? ""),
      );
      if (!result.error) {
        setBody("");
      }
      return result;
    },
    {},
  );

  return (
    <form action={formAction} className="space-y-2">
      <label htmlFor="comment-body" className="block text-sm font-medium">
        Add a comment
      </label>
      <textarea
        id="comment-body"
        name="body"
        value={body}
        onChange={(event) => setBody(event.target.value)}
        rows={3}
        maxLength={MAX_LENGTH}
        className="w-full rounded border bg-white px-3 py-2 text-sm"
      />
      {state.error && (
        <p role="alert" className="text-sm text-red-600">
          {state.error}
        </p>
      )}
      <div className="flex items-center justify-between">
        <span className="text-xs text-gray-500">
          {body.length}/{MAX_LENGTH}
        </span>
        <button
          type="submit"
          disabled={isPending}
          className="rounded bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {isPending ? "Adding..." : "Add comment"}
        </button>
      </div>
    </form>
  );
}
