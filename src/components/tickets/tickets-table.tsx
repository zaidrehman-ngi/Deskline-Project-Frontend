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
  if (tickets.length === 0) {
    return <p className="text-gray-500">No tickets yet.</p>;
  }

  return (
    <div className="overflow-x-auto rounded border bg-white">
      <table className="w-full text-left text-sm">
        <thead className="border-b bg-gray-100 text-gray-600">
          <tr>
            {columns.map((column) => (
              <th key={column} className="px-4 py-2">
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
