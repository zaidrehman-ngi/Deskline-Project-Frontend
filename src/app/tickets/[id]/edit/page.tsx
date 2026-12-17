import { Suspense } from "react";
import EditTicketForm from "@/components/tickets/edit-ticket-form";
import Loader from "@/components/ui/loader";
import SectionErrorBoundary from "@/components/ui/section-error-boundary";

export default function EditTicketPage({
  params,
}: PageProps<"/tickets/[id]/edit">) {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Edit ticket</h1>
      <SectionErrorBoundary message="The ticket could not be loaded. Please try again.">
        <Suspense fallback={<Loader text="Loading ticket..." />}>
          <EditTicketForm params={params} />
        </Suspense>
      </SectionErrorBoundary>
    </div>
  );
}
