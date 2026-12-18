"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ApiError } from "@/lib/api-client";
import { TOKEN_COOKIE } from "@/lib/auth-cookie";
import { login } from "@/services/auth.service";

export type LoginFormState = {
  email: string;
  error?: string;
};

const ONE_DAY_IN_SECONDS = 60 * 60 * 24;

export async function submitLogin(
  _previous: LoginFormState,
  formData: FormData,
): Promise<LoginFormState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return { email, error: "Email and password are required." };
  }

  let accessToken: string;

  try {
    ({ accessToken } = await login({ email, password }));
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) {
      return { email, error: "Invalid email or password." };
    }
    if (error instanceof ApiError && error.status === 400) {
      return { email, error: error.message };
    }
    return { email, error: "Could not log in. Please try again." };
  }

  const cookieStore = await cookies();
  cookieStore.set(TOKEN_COOKIE, accessToken, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: ONE_DAY_IN_SECONDS,
  });

  redirect("/tickets");
}

export async function logout() {
  const cookieStore = await cookies();
  cookieStore.delete(TOKEN_COOKIE);
  redirect("/login");
}
