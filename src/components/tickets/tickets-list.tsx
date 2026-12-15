import type { SearchParams } from "@/lib/types";
import { getCategories } from "@/services/categories.service";
import { getTickets } from "@/services/tickets.service";
import { parseTicketFilters } from "@/utils/ticket-filters";
import TicketFilters from "./ticket-filters";
import TicketsEmpty from "./tickets-empty";
import TicketsPagination from "./tickets-pagination";
import TicketsTable from "./tickets-table";

type TicketsListProps = {
  searchParams: Promise<SearchParams>;
};

export default async function TicketsList({ searchParams }: TicketsListProps) {
  const filters = parseTicketFilters(await searchParams);
  const [{ data: tickets, meta }, categories] = await Promise.all([
    getTickets(filters),
    getCategories(),
  ]);

  const from = (meta.page - 1) * meta.limit + 1;
  const to = from + tickets.length - 1;

  return (
    <div className="space-y-4">
      <TicketFilters
        key={filters.search ?? ""}
        categories={categories}
        filters={filters}
      />

      {tickets.length === 0 ? (
        <TicketsEmpty filters={filters} totalPages={meta.totalPages} />
      ) : (
        <>
          <p className="text-sm text-gray-500">
            Showing {from}-{to} of {meta.total}
          </p>
          <TicketsTable tickets={tickets} />
          <TicketsPagination filters={filters} meta={meta} />
        </>
      )}
    </div>
  );
}
