import "server-only";
import type { CurrentUser, Role } from "./types";

const ROLES: Role[] = ["REQUESTER", "AGENT", "ADMIN"];

export function getCurrentUser(): CurrentUser | null {
  const token = process.env.API_TOKEN;
  const payload = token?.split(".")[1];

  if (!payload) {
    return null;
  }

  try {
    const { sub, role } = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf8"),
    );

    if (typeof sub !== "string" || !ROLES.includes(role)) {
      return null;
    }

    return { id: sub, role };
  } catch {
    return null;
  }
}
