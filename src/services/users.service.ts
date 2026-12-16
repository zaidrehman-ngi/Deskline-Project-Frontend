import apiClient from "@/lib/api-client";
import type { Agent } from "@/lib/types";

export async function getAgents() {
  const { data } = await apiClient.get<Agent[]>("/users/agents");
  return data;
}
