"use client";

import { useState, useTransition } from "react";
import { changeTicket } from "@/actions/tickets";
import type {
  Ticket,
  TicketPriority,
  TicketStatus,
  TicketUpdate,
} from "@/lib/types";
import { formatLabel } from "@/utils/format-label";
import { TICKET_PRIORITIES, TICKET_STATUSES } from "@/utils/ticket-filters";

type TicketControlsProps = {
  ticket: Ticket;
  currentUserId: string;
};

const selectClass =
  "rounded border bg-white px-3 py-2 text-sm disabled:opacity-50";

export default function TicketControls({
  ticket,
  currentUserId,
}: TicketControlsProps) {
  const [status, setStatus] = useState(ticket.status);
  const [priority, setPriority] = useState(ticket.priority);
  const [error, setError] = useState<string>();
  const [isPending, startTransition] = useTransition();

  const assignedToMe = ticket.assignee?.id === currentUserId;
  const assigneeLabel = assignedToMe
    ? "Assigned to you"
    : ticket.assignee
      ? `Assigned to ${ticket.assignee.name}`
      : "Unassigned";

  function save(changes: TicketUpdate) {
    setError(undefined);
    startTransition(async () => {
      const result = await changeTicket(ticket.id, changes);
      if (result.error) {
        setError(result.error);
        setStatus(ticket.status);
        setPriority(ticket.priority);
      }
    });
  }

  function handleStatusChange(value: TicketStatus) {
    setStatus(value);
    save({ status: value });
  }

  function handlePriorityChange(value: TicketPriority) {
    setPriority(value);
    save({ priority: value });
  }

  return (
    <section className="space-y-3 rounded border bg-white p-4">
      <h2 className="font-semibold">Manage ticket</h2>

      <div className="flex flex-wrap items-end gap-4">
        <label className="space-y-1 text-sm">
          <span className="block text-gray-500">Status</span>
          <select
            value={status}
            disabled={isPending}
            onChange={(event) =>
              handleStatusChange(event.target.value as TicketStatus)
            }
            className={selectClass}
          >
            {TICKET_STATUSES.map((value) => (
              <option key={value} value={value}>
                {formatLabel(value)}
              </option>
            ))}
          </select>
        </label>

        <label className="space-y-1 text-sm">
          <span className="block text-gray-500">Priority</span>
          <select
            value={priority}
            disabled={isPending}
            onChange={(event) =>
              handlePriorityChange(event.target.value as TicketPriority)
            }
            className={selectClass}
          >
            {TICKET_PRIORITIES.map((value) => (
              <option key={value} value={value}>
                {formatLabel(value)}
              </option>
            ))}
          </select>
        </label>

        <div className="space-y-1 text-sm">
          <span className="block text-gray-500">Assignee</span>
          <div className="flex items-center gap-3">
            <span className="font-medium">{assigneeLabel}</span>
            {assignedToMe ? (
              <button
                type="button"
                disabled={isPending}
                onClick={() => save({ assigneeId: null })}
                className="rounded border bg-white px-3 py-2 hover:bg-gray-100 disabled:opacity-50"
              >
                Unassign
              </button>
            ) : (
              <button
                type="button"
                disabled={isPending}
                onClick={() => save({ assigneeId: currentUserId })}
                className="rounded bg-blue-600 px-3 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
              >
                {ticket.assignee ? "Take over" : "Assign to me"}
              </button>
            )}
          </div>
        </div>

        {isPending && <span className="text-sm text-gray-500">Saving...</span>}
      </div>

      {error && (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}
    </section>
  );
}
