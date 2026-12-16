import type {
  SearchParams,
  SortOrder,
  TicketFilters,
  TicketPriority,
  TicketSortField,
  TicketStatus,
} from "@/lib/types";

export const TICKET_STATUSES: TicketStatus[] = [
  "OPEN",
  "IN_PROGRESS",
  "RESOLVED",
  "CLOSED",
];

export const TICKET_PRIORITIES: TicketPriority[] = ["LOW", "MEDIUM", "HIGH"];

export const TICKET_SORT_FIELDS: TicketSortField[] = [
  "createdAt",
  "updatedAt",
  "priority",
  "status",
  "title",
];

const SORT_ORDERS: SortOrder[] = ["asc", "desc"];

const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function first(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

function oneOf<T extends string>(value: string | undefined, allowed: T[]) {
  return allowed.includes(value as T) ? (value as T) : undefined;
}

export function buildTicketsUrl(filters: TicketFilters) {
  const params = new URLSearchParams();

  for (const [key, value] of Object.entries(filters)) {
    if (value) {
      params.set(key, String(value));
    }
  }

  const query = params.toString();
  return query ? `/tickets?${query}` : "/tickets";
}

export function hasActiveFilters(filters: TicketFilters) {
  return Boolean(
    filters.status ||
      filters.priority ||
      filters.categoryId ||
      filters.assigneeId ||
      filters.search,
  );
}

export function isUuid(value: string) {
  return UUID_PATTERN.test(value);
}

function uuidOrUndefined(value: string | undefined) {
  return value && isUuid(value) ? value : undefined;
}

export function parseTicketFilters(params: SearchParams): TicketFilters {
  const search = first(params.search)?.trim().slice(0, 100);
  const page = Number(first(params.page));

  return {
    status: oneOf(first(params.status), TICKET_STATUSES),
    priority: oneOf(first(params.priority), TICKET_PRIORITIES),
    categoryId: uuidOrUndefined(first(params.categoryId)),
    assigneeId: uuidOrUndefined(first(params.assigneeId)),
    search: search || undefined,
    sortBy: oneOf(first(params.sortBy), TICKET_SORT_FIELDS),
    order: oneOf(first(params.order), SORT_ORDERS),
    page: Number.isInteger(page) && page > 0 ? page : undefined,
  };
}
