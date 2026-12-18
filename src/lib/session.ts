import "server-only";
import { cookies } from "next/headers";
import { TOKEN_COOKIE } from "./auth-cookie";
import type { CurrentUser, Role } from "./types";

const ROLES: Role[] = ["REQUESTER", "AGENT", "ADMIN"];

export async function getToken() {
  const cookieStore = await cookies();
  return cookieStore.get(TOKEN_COOKIE)?.value;
}

export async function getCurrentUser(): Promise<CurrentUser | null> {
  const token = await getToken();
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
