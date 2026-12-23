"use client";

import { useActionState, useState, useTransition } from "react";
import { draftReply } from "@/actions/assistant";
import { addComment, type CommentActionResult } from "@/actions/comments";

type CommentFormProps = {
  ticketId: string;
  canDraft: boolean;
};

const MAX_LENGTH = 2000;

export default function CommentForm({ ticketId, canDraft }: CommentFormProps) {
  const [body, setBody] = useState("");
  const [draftError, setDraftError] = useState("");
  const [isDrafting, startDrafting] = useTransition();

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

  function handleDraft() {
    if (
      body.trim() &&
      !window.confirm("Replace what you have typed with a drafted reply?")
    ) {
      return;
    }
    setDraftError("");
    startDrafting(async () => {
      const result = await draftReply(ticketId);
      if ("error" in result) {
        setDraftError(result.error);
        return;
      }
      setBody(result.draft.slice(0, MAX_LENGTH));
    });
  }

  const error = draftError || state.error;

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
        disabled={isDrafting}
        className="w-full rounded border bg-white px-3 py-2 text-sm disabled:bg-gray-100"
      />
      {error && (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs text-gray-500">
          {body.length}/{MAX_LENGTH}
        </span>
        <div className="flex gap-2">
          {canDraft && (
            <button
              type="button"
              onClick={handleDraft}
              disabled={isDrafting || isPending}
              className="rounded border bg-white px-4 py-2 text-sm hover:bg-gray-100 disabled:opacity-50"
            >
              {isDrafting ? "Drafting..." : "Draft reply"}
            </button>
          )}
          <button
            type="submit"
            disabled={isPending || isDrafting}
            className="rounded bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700 disabled:opacity-50"
          >
            {isPending ? "Adding..." : "Add comment"}
          </button>
        </div>
      </div>
    </form>
  );
}
