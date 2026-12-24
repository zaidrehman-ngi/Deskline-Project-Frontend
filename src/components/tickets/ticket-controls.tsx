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

const selectClass = "field";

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
    <section className="card space-y-4 p-5">
      <h2 className="font-semibold">Manage ticket</h2>

      <div className="space-y-4">
        <label className="block space-y-1 text-sm">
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

        <label className="block space-y-1 text-sm">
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
          <div className="flex items-center justify-between gap-3">
            <span className="font-medium">{assigneeLabel}</span>
            {assignedToMe ? (
              <button
                type="button"
                disabled={isPending}
                onClick={() => save({ assigneeId: null })}
                className="btn-secondary"
              >
                Unassign
              </button>
            ) : (
              <button
                type="button"
                disabled={isPending}
                onClick={() => save({ assigneeId: currentUserId })}
                className="btn-primary"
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
