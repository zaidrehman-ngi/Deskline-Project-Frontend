import Link from "next/link";
import { PriorityBadge, StatusBadge } from "@/components/ui/badge";
import type { Ticket } from "@/lib/types";
import { formatDate } from "@/utils/format-date";

type TicketRowProps = {
  ticket: Ticket;
};

export default function TicketRow({ ticket }: TicketRowProps) {
  return (
    <tr className="border-b transition-colors last:border-0 hover:bg-gray-50">
      <td className="max-w-xs px-4 py-3">
        <Link
          href={`/tickets/${ticket.id}`}
          className="font-medium text-gray-900 hover:text-blue-600"
        >
          {ticket.title}
        </Link>
      </td>
      <td className="px-4 py-3">
        <StatusBadge status={ticket.status} />
      </td>
      <td className="px-4 py-3">
        <PriorityBadge priority={ticket.priority} />
      </td>
      <td className="px-4 py-3 text-gray-600">{ticket.category.name}</td>
      <td className="px-4 py-3 text-gray-600">{ticket.requester.name}</td>
      <td className="px-4 py-3 text-gray-600">
        {ticket.assignee?.name ?? (
          <span className="text-gray-400">Unassigned</span>
        )}
      </td>
      <td className="whitespace-nowrap px-4 py-3 text-gray-500">
        {formatDate(ticket.createdAt)}
      </td>
    </tr>
  );
}
