import Link from "next/link";
import type { Ticket } from "@/lib/types";
import { formatDate } from "@/utils/format-date";
import { formatLabel } from "@/utils/format-label";

type TicketRowProps = {
  ticket: Ticket;
};

export default function TicketRow({ ticket }: TicketRowProps) {
  return (
    <tr className="border-b last:border-0">
      <td className="px-4 py-2 font-medium">
        <Link
          href={`/tickets/${ticket.id}`}
          className="text-blue-600 hover:underline"
        >
          {ticket.title}
        </Link>
      </td>
      <td className="px-4 py-2">{formatLabel(ticket.status)}</td>
      <td className="px-4 py-2">{formatLabel(ticket.priority)}</td>
      <td className="px-4 py-2">{ticket.category.name}</td>
      <td className="px-4 py-2">{ticket.requester.name}</td>
      <td className="px-4 py-2">{ticket.assignee?.name ?? "Unassigned"}</td>
      <td className="px-4 py-2">{formatDate(ticket.createdAt)}</td>
    </tr>
  );
}
