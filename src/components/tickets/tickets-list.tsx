import { getTickets } from "@/services/tickets.service";
import TicketsTable from "./tickets-table";

export default async function TicketsList() {
  const { data: tickets, meta } = await getTickets();

  return (
    <div className="space-y-2">
      <p className="text-sm text-gray-500">{meta.total} total</p>
      <TicketsTable tickets={tickets} />
    </div>
  );
}
