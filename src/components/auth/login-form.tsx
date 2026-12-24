"use client";

import Link from "next/link";
import { useActionState } from "react";
import { submitLogin } from "@/actions/auth";

const inputClass = "field";

export default function LoginForm() {
  const [state, formAction, isPending] = useActionState(submitLogin, {
    email: "",
  });

  return (
    <form action={formAction} className="space-y-4">
      <div className="space-y-1">
        <label htmlFor="email" className="block text-sm font-medium">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          defaultValue={state.email}
          key={state.email}
          className={inputClass}
        />
      </div>
      <div className="space-y-1">
        <label htmlFor="password" className="block text-sm font-medium">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          autoComplete="current-password"
          className={inputClass}
        />
      </div>
      {state.error && (
        <p role="alert" className="text-sm text-red-600">
          {state.error}
        </p>
      )}
      <button
        type="submit"
        disabled={isPending}
        className="btn-primary w-full"
      >
        {isPending ? "Logging in..." : "Log in"}
      </button>
      <p className="text-center text-sm text-gray-600">
        No account yet?{" "}
        <Link href="/register" className="link">
          Create one
        </Link>
      </p>
    </form>
  );
}
