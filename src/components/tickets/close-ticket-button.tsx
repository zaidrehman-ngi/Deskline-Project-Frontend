"use client";

import { useState, useTransition } from "react";
import { changeTicket } from "@/actions/tickets";

type CloseTicketButtonProps = {
  ticketId: string;
};

export default function CloseTicketButton({ ticketId }: CloseTicketButtonProps) {
  const [error, setError] = useState<string>();
  const [isPending, startTransition] = useTransition();

  function handleClose() {
    if (!window.confirm("Close this ticket?")) {
      return;
    }

    setError(undefined);
    startTransition(async () => {
      const result = await changeTicket(ticketId, { status: "CLOSED" });
      if (result.error) {
        setError(result.error);
      }
    });
  }

  return (
    <section className="flex flex-wrap items-center gap-3 rounded border bg-white p-4">
      <p className="flex-1 text-sm text-gray-600">
        Is your issue sorted? You can close this ticket.
      </p>
      <button
        type="button"
        onClick={handleClose}
        disabled={isPending}
        className="rounded border border-red-300 bg-white px-4 py-2 text-sm text-red-700 hover:bg-red-50 disabled:opacity-50"
      >
        {isPending ? "Closing..." : "Close ticket"}
      </button>
      {error && (
        <p role="alert" className="w-full text-sm text-red-600">
          {error}
        </p>
      )}
    </section>
  );
}
