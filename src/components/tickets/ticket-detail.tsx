import Link from "next/link";
import { Suspense } from "react";
import TicketComments from "@/components/comments/ticket-comments";
import { PriorityBadge, StatusBadge } from "@/components/ui/badge";
import Loader from "@/components/ui/loader";
import SectionErrorBoundary from "@/components/ui/section-error-boundary";
import { getCurrentUser } from "@/lib/session";
import { getTicket } from "@/services/tickets.service";
import { formatDate } from "@/utils/format-date";
import CloseTicketButton from "./close-ticket-button";
import TicketControls from "./ticket-controls";

type TicketDetailProps = {
  params: Promise<{ id: string }>;
};

export default async function TicketDetail({ params }: TicketDetailProps) {
  const { id } = await params;
  const ticket = await getTicket(id);
  const user = await getCurrentUser();
  const canManage = user?.role === "AGENT" || user?.role === "ADMIN";
  const canClose =
    user?.role === "REQUESTER" &&
    ticket.requester.id === user.id &&
    ticket.status !== "CLOSED";

  const details = [
    { label: "Category", value: ticket.category.name },
    { label: "Requester", value: ticket.requester.name },
    { label: "Assignee", value: ticket.assignee?.name ?? "Unassigned" },
    { label: "Created", value: formatDate(ticket.createdAt) },
    { label: "Updated", value: formatDate(ticket.updatedAt) },
  ];

  return (
    <article className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-2">
          <h1 className="text-2xl font-semibold tracking-tight">
            {ticket.title}
          </h1>
          <div className="flex flex-wrap gap-2">
            <StatusBadge status={ticket.status} />
            <PriorityBadge priority={ticket.priority} />
          </div>
        </div>
        <Link
          href={`/tickets/${ticket.id}/edit`}
          className="btn-secondary shrink-0"
        >
          Edit
        </Link>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <section className="card p-5">
            <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-gray-500">
              Description
            </h2>
            <p className="whitespace-pre-wrap leading-relaxed text-gray-800">
              {ticket.description}
            </p>
          </section>

          <SectionErrorBoundary message="Comments could not be loaded. Please try again.">
            <Suspense fallback={<Loader text="Loading comments..." />}>
              <TicketComments ticketId={ticket.id} />
            </Suspense>
          </SectionErrorBoundary>
        </div>

        <aside className="space-y-6">
          <dl className="card divide-y text-sm">
            {details.map((detail) => (
              <div
                key={detail.label}
                className="flex justify-between gap-4 px-5 py-3"
              >
                <dt className="text-gray-500">{detail.label}</dt>
                <dd className="text-right font-medium">{detail.value}</dd>
              </div>
            ))}
          </dl>

          {user && canManage && (
            <TicketControls
              key={ticket.updatedAt}
              ticket={ticket}
              currentUserId={user.id}
            />
          )}

          {canClose && <CloseTicketButton ticketId={ticket.id} />}
        </aside>
      </div>
    </article>
  );
}
