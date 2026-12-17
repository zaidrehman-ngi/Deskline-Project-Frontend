import Link from "next/link";
import { Suspense } from "react";
import TicketDetail from "@/components/tickets/ticket-detail";
import Loader from "@/components/ui/loader";
import SectionErrorBoundary from "@/components/ui/section-error-boundary";

export default function TicketPage({ params }: PageProps<"/tickets/[id]">) {
  return (
    <div className="space-y-4">
      <Link href="/tickets" className="text-sm text-blue-600 hover:underline">
        Back to tickets
      </Link>
      <SectionErrorBoundary message="This ticket could not be loaded. Please try again.">
        <Suspense fallback={<Loader text="Loading ticket..." />}>
          <TicketDetail params={params} />
        </Suspense>
      </SectionErrorBoundary>
    </div>
  );
}
