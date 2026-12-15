import Link from "next/link";
import type { Paginated, Ticket, TicketFilters } from "@/lib/types";
import { buildTicketsUrl } from "@/utils/ticket-filters";

type TicketsPaginationProps = {
  filters: TicketFilters;
  meta: Paginated<Ticket>["meta"];
};

const linkClass = "rounded border bg-white px-3 py-1 hover:bg-gray-100";
const disabledClass = "rounded border px-3 py-1 text-gray-300";

export default function TicketsPagination({
  filters,
  meta,
}: TicketsPaginationProps) {
  const { page, totalPages } = meta;

  if (totalPages <= 1) {
    return null;
  }

  const hasPrevious = page > 1 && page <= totalPages;
  const hasNext = page < totalPages;

  return (
    <nav
      aria-label="Pagination"
      className="flex items-center justify-between text-sm"
    >
      <p className="text-gray-500">
        Page {page} of {totalPages}
      </p>
      <div className="flex gap-2">
        {hasPrevious ? (
          <Link
            href={buildTicketsUrl({ ...filters, page: page - 1 })}
            scroll={false}
            className={linkClass}
          >
            Previous
          </Link>
        ) : (
          <span className={disabledClass}>Previous</span>
        )}
        {hasNext ? (
          <Link
            href={buildTicketsUrl({ ...filters, page: page + 1 })}
            scroll={false}
            className={linkClass}
          >
            Next
          </Link>
        ) : (
          <span className={disabledClass}>Next</span>
        )}
      </div>
    </nav>
  );
}
