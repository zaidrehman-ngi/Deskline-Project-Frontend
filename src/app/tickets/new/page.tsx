import { Suspense } from "react";
import NewTicketForm from "@/components/tickets/new-ticket-form";
import Loader from "@/components/ui/loader";
import PageHeader from "@/components/ui/page-header";
import SectionErrorBoundary from "@/components/ui/section-error-boundary";

export default function NewTicketPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader
        title="New ticket"
        description="Tell IT what is wrong. The more detail, the faster it gets fixed."
      />
      <SectionErrorBoundary message="The form could not be loaded. Please try again.">
        <Suspense fallback={<Loader text="Loading form..." />}>
          <NewTicketForm />
        </Suspense>
      </SectionErrorBoundary>
    </div>
  );
}
