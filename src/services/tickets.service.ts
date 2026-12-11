import apiClient from "@/lib/api-client";
import type { Paginated, Ticket } from "@/lib/types";

export async function getTickets() {
  const { data } = await apiClient.get<Paginated<Ticket>>("/tickets");
  return data;
}
