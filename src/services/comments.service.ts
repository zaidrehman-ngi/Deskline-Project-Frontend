import apiClient from "@/lib/api-client";
import type { Comment } from "@/lib/types";

export async function getComments(ticketId: string) {
  const { data } = await apiClient.get<Comment[]>(
    `/tickets/${ticketId}/comments`,
  );
  return data;
}

export async function createComment(ticketId: string, body: string) {
  const { data } = await apiClient.post<Comment>(
    `/tickets/${ticketId}/comments`,
    { body },
  );
  return data;
}
