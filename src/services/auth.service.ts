import apiClient from "@/lib/api-client";
import type {
  LoginInput,
  LoginResponse,
  RegisterInput,
  UserSummary,
} from "@/lib/types";

export async function login(input: LoginInput) {
  const { data } = await apiClient.post<LoginResponse>("/auth/login", input);
  return data;
}

export async function register(input: RegisterInput) {
  const { data } = await apiClient.post<UserSummary>("/auth/register", input);
  return data;
}
