import { notFound } from "next/navigation";
import apiClient, { ApiError } from "@/lib/api-client";
import type { Paginated, Ticket, TicketFilters } from "@/lib/types";
import { isUuid } from "@/utils/ticket-filters";

export async function getTickets(filters: TicketFilters = {}) {
  const { data } = await apiClient.get<Paginated<Ticket>>("/tickets", {
    params: filters,
  });
  return data;
}

export async function getTicket(id: string) {
  if (!isUuid(id)) {
    notFound();
  }

  try {
    const { data } = await apiClient.get<Ticket>(`/tickets/${id}`);
    return data;
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) {
      notFound();
    }
    throw error;
  }
}
