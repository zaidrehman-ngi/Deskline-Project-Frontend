import apiClient from "@/lib/api-client";
import type { Paginated, Ticket, TicketFilters } from "@/lib/types";

export async function getTickets(filters: TicketFilters = {}) {
  const { data } = await apiClient.get<Paginated<Ticket>>("/tickets", {
    params: filters,
  });
  return data;
}
