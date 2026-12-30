"use server";

import { refresh } from "next/cache";
import { ApiError } from "@/lib/api-client";
import {
  createCategory,
  deleteCategory,
  updateCategory,
} from "@/services/categories.service";

export type CategoryActionResult = {
  error?: string;
};

const MAX_NAME_LENGTH = 50;

function checkName(name: string) {
  if (!name) {
    return "Category name cannot be empty.";
  }
  if (name.length > MAX_NAME_LENGTH) {
    return `Category name must be ${MAX_NAME_LENGTH} characters or fewer.`;
  }
}

function toResult(error: unknown, fallback: string): CategoryActionResult {
  if (error instanceof ApiError) {
    return { error: error.message };
  }
  return { error: fallback };
}

export async function addCategory(
  value: string,
): Promise<CategoryActionResult> {
  const name = value.trim();
  const problem = checkName(name);
  if (problem) {
    return { error: problem };
  }

  try {
    await createCategory(name);
  } catch (error) {
    return toResult(error, "Could not add the category. Please try again.");
  }

  refresh();
  return {};
}

export async function renameCategory(
  id: string,
  value: string,
): Promise<CategoryActionResult> {
  const name = value.trim();
  const problem = checkName(name);
  if (problem) {
    return { error: problem };
  }

  try {
    await updateCategory(id, name);
  } catch (error) {
    return toResult(error, "Could not rename the category. Please try again.");
  }

  refresh();
  return {};
}

export async function removeCategory(
  id: string,
): Promise<CategoryActionResult> {
  try {
    await deleteCategory(id);
  } catch (error) {
    return toResult(error, "Could not delete the category. Please try again.");
  }

  refresh();
  return {};
}
