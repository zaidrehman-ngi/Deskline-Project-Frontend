import apiClient from "@/lib/api-client";
import type { Category } from "@/lib/types";

export async function getCategories() {
  const { data } = await apiClient.get<Category[]>("/categories");
  return data;
}
