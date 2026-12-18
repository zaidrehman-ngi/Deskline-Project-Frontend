import Link from "next/link";
import { Suspense } from "react";
import TicketComments from "@/components/comments/ticket-comments";
import Loader from "@/components/ui/loader";
import SectionErrorBoundary from "@/components/ui/section-error-boundary";
import { getCurrentUser } from "@/lib/session";
import { getTicket } from "@/services/tickets.service";
import { formatDate } from "@/utils/format-date";
import { formatLabel } from "@/utils/format-label";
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
    { label: "Status", value: formatLabel(ticket.status) },
    { label: "Priority", value: formatLabel(ticket.priority) },
    { label: "Category", value: ticket.category.name },
    { label: "Requester", value: ticket.requester.name },
    { label: "Assignee", value: ticket.assignee?.name ?? "Unassigned" },
    { label: "Created", value: formatDate(ticket.createdAt) },
    { label: "Updated", value: formatDate(ticket.updatedAt) },
  ];

  return (
    <article className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <h1 className="text-2xl font-semibold">{ticket.title}</h1>
        <Link
          href={`/tickets/${ticket.id}/edit`}
          className="shrink-0 rounded border bg-white px-4 py-2 text-sm hover:bg-gray-100"
        >
          Edit
        </Link>
      </div>

      <dl className="grid grid-cols-2 gap-4 rounded border bg-white p-4 text-sm sm:grid-cols-4">
        {details.map((detail) => (
          <div key={detail.label}>
            <dt className="text-gray-500">{detail.label}</dt>
            <dd className="font-medium">{detail.value}</dd>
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

      <section className="rounded border bg-white p-4">
        <h2 className="mb-2 font-semibold">Description</h2>
        <p className="whitespace-pre-wrap text-gray-700">
          {ticket.description}
        </p>
      </section>

      <SectionErrorBoundary message="Comments could not be loaded. Please try again.">
        <Suspense fallback={<Loader text="Loading comments..." />}>
          <TicketComments ticketId={ticket.id} />
        </Suspense>
      </SectionErrorBoundary>
    </article>
  );
}
