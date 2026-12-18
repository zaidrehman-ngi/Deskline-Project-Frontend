"use server";

import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import { ApiError } from "@/lib/api-client";
import { getCurrentUser } from "@/lib/session";
import type { TicketInput, TicketPriority, TicketUpdate } from "@/lib/types";
import { createTicket, updateTicket } from "@/services/tickets.service";
import { splitFieldErrors, type FieldErrors } from "@/utils/field-errors";

export type TicketActionResult = {
  error?: string;
};

export type TicketFormField = keyof TicketInput;

export type TicketFormState = {
  values: TicketInput;
  fieldErrors?: FieldErrors<TicketFormField>;
  error?: string;
};

const FIELD_LABELS: Record<TicketFormField, string> = {
  title: "Title",
  description: "Description",
  categoryId: "Category",
  priority: "Priority",
};

function readTicketForm(formData: FormData): TicketInput {
  return {
    title: String(formData.get("title") ?? "").trim(),
    description: String(formData.get("description") ?? "").trim(),
    categoryId: String(formData.get("categoryId") ?? ""),
    priority: String(formData.get("priority") ?? "MEDIUM") as TicketPriority,
  };
}

function toFormState(error: unknown, values: TicketInput): TicketFormState {
  if (error instanceof ApiError && error.status === 400) {
    const { fieldErrors, otherErrors } = splitFieldErrors(
      error.messages,
      FIELD_LABELS,
    );
    return {
      values,
      fieldErrors,
      error: otherErrors.length ? otherErrors.join(", ") : undefined,
    };
  }

  if (error instanceof ApiError) {
    return { values, error: error.message };
  }

  return { values, error: "Could not save the ticket. Please try again." };
}

export async function submitNewTicket(
  _previous: TicketFormState,
  formData: FormData,
): Promise<TicketFormState> {
  const values = readTicketForm(formData);
  let ticketId: string;

  try {
    const ticket = await createTicket(values);
    ticketId = ticket.id;
  } catch (error) {
    return toFormState(error, values);
  }

  redirect(`/tickets/${ticketId}`);
}

export async function submitTicketEdit(
  ticketId: string,
  _previous: TicketFormState,
  formData: FormData,
): Promise<TicketFormState> {
  const values = readTicketForm(formData);
  const { priority, ...rest } = values;
  const canChangePriority = (await getCurrentUser())?.role !== "REQUESTER";

  try {
    await updateTicket(
      ticketId,
      canChangePriority ? { ...rest, priority } : rest,
    );
  } catch (error) {
    return toFormState(error, values);
  }

  redirect(`/tickets/${ticketId}`);
}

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
