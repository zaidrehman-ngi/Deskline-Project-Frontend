import type { Ticket } from "@/lib/types";
import TicketRow from "./ticket-row";

const columns = [
  "Title",
  "Status",
  "Priority",
  "Category",
  "Requester",
  "Assignee",
  "Created",
];

type TicketsTableProps = {
  tickets: Ticket[];
};

export default function TicketsTable({ tickets }: TicketsTableProps) {
  return (
    <div className="card overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="border-b bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
          <tr>
            {columns.map((column) => (
              <th key={column} className="px-4 py-3 font-medium">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {tickets.map((ticket) => (
            <TicketRow key={ticket.id} ticket={ticket} />
          ))}
        </tbody>
      </table>
    </div>
  );
}
