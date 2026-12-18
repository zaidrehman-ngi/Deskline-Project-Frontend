"use client";

import Link from "next/link";
import { useActionState } from "react";
import { submitRegister, type RegisterFormField } from "@/actions/auth";

const inputClass = "w-full rounded border bg-white px-3 py-2 text-sm";

export default function RegisterForm() {
  const [state, formAction, isPending] = useActionState(submitRegister, {
    values: { name: "", email: "" },
  });

  function errorFor(field: RegisterFormField) {
    const message = state.fieldErrors?.[field];
    if (!message) {
      return null;
    }
    return (
      <p id={`${field}-error`} className="mt-1 text-sm text-red-600">
        {message}
      </p>
    );
  }

  function describedBy(field: RegisterFormField) {
    return state.fieldErrors?.[field] ? `${field}-error` : undefined;
  }

  return (
    <form
      key={JSON.stringify(state.values)}
      action={formAction}
      className="space-y-4"
    >
      {state.error && (
        <p role="alert" className="rounded bg-red-50 p-3 text-sm text-red-700">
          {state.error}
        </p>
      )}
      <div className="space-y-1">
        <label htmlFor="name" className="block text-sm font-medium">
          Name
        </label>
        <input
          id="name"
          name="name"
          required
          maxLength={100}
          autoComplete="name"
          defaultValue={state.values.name}
          aria-invalid={Boolean(state.fieldErrors?.name)}
          aria-describedby={describedBy("name")}
          className={inputClass}
        />
        {errorFor("name")}
      </div>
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
          defaultValue={state.values.email}
          aria-invalid={Boolean(state.fieldErrors?.email)}
          aria-describedby={describedBy("email")}
          className={inputClass}
        />
        {errorFor("email")}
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
          minLength={8}
          maxLength={72}
          autoComplete="new-password"
          aria-invalid={Boolean(state.fieldErrors?.password)}
          aria-describedby={describedBy("password")}
          className={inputClass}
        />
        {errorFor("password")}
      </div>
      <button
        type="submit"
        disabled={isPending}
        className="w-full rounded bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700 disabled:opacity-50"
      >
        {isPending ? "Creating account..." : "Create account"}
      </button>
      <p className="text-center text-sm text-gray-600">
        Already have an account?{" "}
        <Link href="/login" className="text-blue-600 hover:underline">
          Log in
        </Link>
      </p>
    </form>
  );
}
