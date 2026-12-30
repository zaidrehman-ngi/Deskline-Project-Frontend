"use server";

import { refresh } from "next/cache";
import { ApiError } from "@/lib/api-client";
import type { Role } from "@/lib/types";
import { updateUserRole } from "@/services/users.service";

export type UserActionResult = {
  error?: string;
};

export async function changeUserRole(
  id: string,
  role: Role,
): Promise<UserActionResult> {
  try {
    await updateUserRole(id, role);
  } catch (error) {
    if (error instanceof ApiError) {
      return { error: error.message };
    }
    return { error: "Could not change the role. Please try again." };
  }

  refresh();
  return {};
}
