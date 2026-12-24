import Link from "next/link";
import type { TicketFilters } from "@/lib/types";
import { buildTicketsUrl, hasActiveFilters } from "@/utils/ticket-filters";

type TicketsEmptyProps = {
  filters: TicketFilters;
  totalPages: number;
};

export default function TicketsEmpty({
  filters,
  totalPages,
}: TicketsEmptyProps) {
  if (totalPages > 0) {
    return (
      <div className="card p-10 text-center">
        <p className="text-gray-600">This page has no tickets.</p>
        <Link
          href={buildTicketsUrl({ ...filters, page: undefined })}
          className="btn-secondary mt-4"
        >
          Go to the first page
        </Link>
      </div>
    );
  }

  if (hasActiveFilters(filters)) {
    return (
      <div className="card p-10 text-center">
        <p className="text-gray-600">No tickets match these filters.</p>
        <Link href="/tickets" className="btn-secondary mt-4">
          Clear filters
        </Link>
      </div>
    );
  }

  return (
    <div className="card p-10 text-center">
      <p className="font-medium text-gray-900">No tickets yet.</p>
      <p className="mt-1 text-sm text-gray-500">
        Tickets you raise will show up here.
      </p>
      <Link href="/tickets/new" className="btn-primary mt-4">
        Raise a ticket
      </Link>
    </div>
  );
}
