import apiClient from "@/lib/api-client";
import type { LoginInput, LoginResponse } from "@/lib/types";

export async function login(input: LoginInput) {
  const { data } = await apiClient.post<LoginResponse>("/auth/login", input);
  return data;
}
