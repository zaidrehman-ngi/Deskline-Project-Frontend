import apiClient from "@/lib/api-client";
import type { Category } from "@/lib/types";

export async function getCategories() {
  const { data } = await apiClient.get<Category[]>("/categories");
  return data;
}

export async function createCategory(name: string) {
  const { data } = await apiClient.post<Category>("/categories", { name });
  return data;
}

export async function updateCategory(id: string, name: string) {
  const { data } = await apiClient.patch<Category>(`/categories/${id}`, {
    name,
  });
  return data;
}

export async function deleteCategory(id: string) {
  await apiClient.delete(`/categories/${id}`);
}
