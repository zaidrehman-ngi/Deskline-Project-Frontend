import Link from "next/link";
import { Suspense } from "react";
import TicketsList from "@/components/tickets/tickets-list";
import Loader from "@/components/ui/loader";
import PageHeader from "@/components/ui/page-header";
import SectionErrorBoundary from "@/components/ui/section-error-boundary";

export default function TicketsPage({ searchParams }: PageProps<"/tickets">) {
  return (
    <div>
      <PageHeader
        title="Tickets"
        description="Filter, search and open any ticket you can see."
        action={
          <Link href="/tickets/new" className="btn-primary">
            New ticket
          </Link>
        }
      />
      <SectionErrorBoundary message="Tickets could not be loaded. Please try again.">
        <Suspense fallback={<Loader text="Loading tickets..." />}>
          <TicketsList searchParams={searchParams} />
        </Suspense>
      </SectionErrorBoundary>
    </div>
  );
}
