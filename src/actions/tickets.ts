"use server";

import { refresh } from "next/cache";
import { ApiError } from "@/lib/api-client";
import type { TicketUpdate } from "@/lib/types";
import { updateTicket } from "@/services/tickets.service";

export type TicketActionResult = {
  error?: string;
};

export async function changeTicket(
  ticketId: string,
  changes: TicketUpdate,
): Promise<TicketActionResult> {
  try {
    await updateTicket(ticketId, changes);
  } catch (error) {
    if (error instanceof ApiError) {
      return { error: error.message };
    }
    return { error: "Could not update the ticket. Please try again." };
  }

  refresh();
  return {};
}
