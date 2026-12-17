import Link from "next/link";
import { Suspense } from "react";
import TicketsList from "@/components/tickets/tickets-list";
import Loader from "@/components/ui/loader";
import SectionErrorBoundary from "@/components/ui/section-error-boundary";

export default function TicketsPage({ searchParams }: PageProps<"/tickets">) {
  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Tickets</h1>
        <Link
          href="/tickets/new"
          className="rounded bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700"
        >
          New ticket
        </Link>
      </div>
      <SectionErrorBoundary message="Tickets could not be loaded. Please try again.">
        <Suspense fallback={<Loader text="Loading tickets..." />}>
          <TicketsList searchParams={searchParams} />
        </Suspense>
      </SectionErrorBoundary>
    </div>
  );
}
