import { Suspense } from "react";
import TicketsList from "@/components/tickets/tickets-list";
import Loader from "@/components/ui/loader";
import SectionErrorBoundary from "@/components/ui/section-error-boundary";

export default function TicketsPage({ searchParams }: PageProps<"/tickets">) {
  return (
    <div>
      <h1 className="mb-4 text-2xl font-semibold">Tickets</h1>
      <SectionErrorBoundary message="Tickets could not be loaded. Please try again.">
        <Suspense fallback={<Loader text="Loading tickets..." />}>
          <TicketsList searchParams={searchParams} />
        </Suspense>
      </SectionErrorBoundary>
    </div>
  );
}
