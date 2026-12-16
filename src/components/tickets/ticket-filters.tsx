"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition, type FormEvent } from "react";
import type {
  Agent,
  Category,
  SortOrder,
  TicketFilters as Filters,
  TicketSortField,
} from "@/lib/types";
import { formatLabel } from "@/utils/format-label";
import {
  TICKET_PRIORITIES,
  TICKET_STATUSES,
  buildTicketsUrl,
} from "@/utils/ticket-filters";

const SORT_OPTIONS = [
  { value: "createdAt:desc", label: "Newest first" },
  { value: "createdAt:asc", label: "Oldest first" },
  { value: "updatedAt:desc", label: "Recently updated" },
  { value: "priority:desc", label: "Highest priority" },
  { value: "status:asc", label: "Status" },
  { value: "title:asc", label: "Title A-Z" },
];

type TicketFiltersProps = {
  categories: Category[];
  agents?: Agent[];
  filters: Filters;
};

const selectClass = "rounded border bg-white px-3 py-2 text-sm";

export default function TicketFilters({
  categories,
  agents,
  filters,
}: TicketFiltersProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [search, setSearch] = useState(filters.search ?? "");

  function navigate(next: Filters) {
    startTransition(() => {
      router.push(buildTicketsUrl(next), { scroll: false });
    });
  }

  function applyFilters(changes: Partial<Filters>) {
    navigate({ ...filters, ...changes, page: undefined });
  }

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    applyFilters({ search: search.trim() || undefined });
  }

  function handleSortChange(value: string) {
    const [sortBy, order] = value.split(":") as [TicketSortField, SortOrder];
    applyFilters({ sortBy, order });
  }

  function clearFilters() {
    setSearch("");
    navigate({});
  }

  const sortValue = `${filters.sortBy ?? "createdAt"}:${filters.order ?? "desc"}`;

  return (
    <div className="flex flex-wrap items-center gap-3">
      <form onSubmit={handleSearch} className="flex gap-2">
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search title or description"
          maxLength={100}
          className="w-64 rounded border bg-white px-3 py-2 text-sm"
        />
        <button
          type="submit"
          className="rounded bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700"
        >
          Search
        </button>
      </form>

      <select
        aria-label="Status"
        value={filters.status ?? ""}
        onChange={(event) =>
          applyFilters({
            status: (event.target.value || undefined) as Filters["status"],
          })
        }
        className={selectClass}
      >
        <option value="">All statuses</option>
        {TICKET_STATUSES.map((status) => (
          <option key={status} value={status}>
            {formatLabel(status)}
          </option>
        ))}
      </select>

      <select
        aria-label="Priority"
        value={filters.priority ?? ""}
        onChange={(event) =>
          applyFilters({
            priority: (event.target.value || undefined) as Filters["priority"],
          })
        }
        className={selectClass}
      >
        <option value="">All priorities</option>
        {TICKET_PRIORITIES.map((priority) => (
          <option key={priority} value={priority}>
            {formatLabel(priority)}
          </option>
        ))}
      </select>

      <select
        aria-label="Category"
        value={filters.categoryId ?? ""}
        onChange={(event) =>
          applyFilters({ categoryId: event.target.value || undefined })
        }
        className={selectClass}
      >
        <option value="">All categories</option>
        {categories.map((category) => (
          <option key={category.id} value={category.id}>
            {category.name}
          </option>
        ))}
      </select>

      {agents && (
        <select
          aria-label="Assignee"
          value={filters.assigneeId ?? ""}
          onChange={(event) =>
            applyFilters({ assigneeId: event.target.value || undefined })
          }
          className={selectClass}
        >
          <option value="">All assignees</option>
          {agents.map((agent) => (
            <option key={agent.id} value={agent.id}>
              {agent.name}
            </option>
          ))}
        </select>
      )}

      <select
        aria-label="Sort"
        value={sortValue}
        onChange={(event) => handleSortChange(event.target.value)}
        className={selectClass}
      >
        {SORT_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

      <button
        type="button"
        onClick={clearFilters}
        className="text-sm text-gray-600 hover:text-black"
      >
        Clear
      </button>

      {isPending && <span className="text-sm text-gray-500">Updating...</span>}
    </div>
  );
}
