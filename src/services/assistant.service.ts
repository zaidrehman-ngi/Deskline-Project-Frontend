import apiClient from "@/lib/api-client";

export async function askAssistant(question: string) {
  const { data } = await apiClient.post<{ answer: string }>(
    "/assistant/ask",
    { question },
  );
  return data.answer;
}

export async function draftTicketReply(ticketId: string) {
  const { data } = await apiClient.post<{ draft: string }>(
    `/assistant/tickets/${ticketId}/draft-reply`,
  );
  return data.draft;
}
