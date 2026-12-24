import { Suspense } from "react";
import EditTicketForm from "@/components/tickets/edit-ticket-form";
import Loader from "@/components/ui/loader";
import PageHeader from "@/components/ui/page-header";
import SectionErrorBoundary from "@/components/ui/section-error-boundary";

export default function EditTicketPage({
  params,
}: PageProps<"/tickets/[id]/edit">) {
  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader title="Edit ticket" />
      <SectionErrorBoundary message="The ticket could not be loaded. Please try again.">
        <Suspense fallback={<Loader text="Loading ticket..." />}>
          <EditTicketForm params={params} />
        </Suspense>
      </SectionErrorBoundary>
    </div>
  );
}
