import { Suspense } from "react";
import TicketsList from "@/components/tickets/tickets-list";
import Loader from "@/components/ui/loader";

export default function TicketsPage() {
  return (
    <div>
      <h1 className="mb-4 text-2xl font-semibold">Tickets</h1>
      <Suspense fallback={<Loader text="Loading tickets..." />}>
        <TicketsList />
      </Suspense>
    </div>
  );
}
