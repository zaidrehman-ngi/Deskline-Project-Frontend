import apiClient from "@/lib/api-client";
import type { Agent, Role, User } from "@/lib/types";

export async function getAgents() {
  const { data } = await apiClient.get<Agent[]>("/users/agents");
  return data;
}

export async function getUsers() {
  const { data } = await apiClient.get<User[]>("/users");
  return data;
}

export async function updateUserRole(id: string, role: Role) {
  const { data } = await apiClient.patch<User>(`/users/${id}/role`, { role });
  return data;
}
