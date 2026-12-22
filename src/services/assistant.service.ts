import apiClient from "@/lib/api-client";

export async function askAssistant(question: string) {
  const { data } = await apiClient.post<{ answer: string }>(
    "/assistant/ask",
    { question },
  );
  return data.answer;
}
