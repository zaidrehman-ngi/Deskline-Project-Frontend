import { Suspense } from "react";
import NewTicketForm from "@/components/tickets/new-ticket-form";
import Loader from "@/components/ui/loader";
import SectionErrorBoundary from "@/components/ui/section-error-boundary";

export default function NewTicketPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">New ticket</h1>
      <SectionErrorBoundary message="The form could not be loaded. Please try again.">
        <Suspense fallback={<Loader text="Loading form..." />}>
          <NewTicketForm />
        </Suspense>
      </SectionErrorBoundary>
    </div>
  );
}
