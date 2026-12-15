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
      <div className="rounded border bg-white p-8 text-center">
        <p className="text-gray-600">This page has no tickets.</p>
        <Link
          href={buildTicketsUrl({ ...filters, page: undefined })}
          className="mt-2 inline-block text-sm text-blue-600 hover:underline"
        >
          Go to the first page
        </Link>
      </div>
    );
  }

  if (hasActiveFilters(filters)) {
    return (
      <div className="rounded border bg-white p-8 text-center">
        <p className="text-gray-600">No tickets match these filters.</p>
        <Link
          href="/tickets"
          className="mt-2 inline-block text-sm text-blue-600 hover:underline"
        >
          Clear filters
        </Link>
      </div>
    );
  }

  return (
    <div className="rounded border bg-white p-8 text-center">
      <p className="text-gray-600">No tickets yet.</p>
    </div>
  );
}
