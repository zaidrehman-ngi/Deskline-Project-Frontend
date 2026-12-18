"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ApiError } from "@/lib/api-client";
import { TOKEN_COOKIE } from "@/lib/auth-cookie";
import type { RegisterInput } from "@/lib/types";
import { login, register } from "@/services/auth.service";
import { splitFieldErrors, type FieldErrors } from "@/utils/field-errors";

export type LoginFormState = {
  email: string;
  error?: string;
};

export type RegisterFormField = keyof RegisterInput;

export type RegisterFormState = {
  values: Omit<RegisterInput, "password">;
  fieldErrors?: FieldErrors<RegisterFormField>;
  error?: string;
};

const ONE_DAY_IN_SECONDS = 60 * 60 * 24;

const REGISTER_LABELS: Record<RegisterFormField, string> = {
  name: "Name",
  email: "Email",
  password: "Password",
};

async function saveToken(accessToken: string) {
  const cookieStore = await cookies();
  cookieStore.set(TOKEN_COOKIE, accessToken, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: ONE_DAY_IN_SECONDS,
  });
}

export async function submitLogin(
  _previous: LoginFormState,
  formData: FormData,
): Promise<LoginFormState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return { email, error: "Email and password are required." };
  }

  try {
    const { accessToken } = await login({ email, password });
    await saveToken(accessToken);
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) {
      return { email, error: "Invalid email or password." };
    }
    if (error instanceof ApiError && error.status === 400) {
      return { email, error: error.message };
    }
    return { email, error: "Could not log in. Please try again." };
  }

  redirect("/tickets");
}

export async function submitRegister(
  _previous: RegisterFormState,
  formData: FormData,
): Promise<RegisterFormState> {
  const input: RegisterInput = {
    name: String(formData.get("name") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim(),
    password: String(formData.get("password") ?? ""),
  };
  const values = { name: input.name, email: input.email };

  try {
    await register(input);
  } catch (error) {
    if (error instanceof ApiError && error.status === 400) {
      const { fieldErrors, otherErrors } = splitFieldErrors(
        error.messages,
        REGISTER_LABELS,
      );
      return {
        values,
        fieldErrors,
        error: otherErrors.length ? otherErrors.join(", ") : undefined,
      };
    }
    if (error instanceof ApiError && error.status === 409) {
      return { values, fieldErrors: { email: error.message } };
    }
    return { values, error: "Could not create the account. Please try again." };
  }

  try {
    const { accessToken } = await login({
      email: input.email,
      password: input.password,
    });
    await saveToken(accessToken);
  } catch {
    redirect("/login");
  }

  redirect("/tickets");
}

export async function logout() {
  const cookieStore = await cookies();
  cookieStore.delete(TOKEN_COOKIE);
  redirect("/login");
}
