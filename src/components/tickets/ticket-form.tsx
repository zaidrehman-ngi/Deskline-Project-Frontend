"use client";

import Link from "next/link";
import { useActionState } from "react";
import type { TicketFormField, TicketFormState } from "@/actions/tickets";
import type { Category, TicketInput } from "@/lib/types";
import { formatLabel } from "@/utils/format-label";
import { TICKET_PRIORITIES } from "@/utils/ticket-filters";

type TicketFormProps = {
  action: (
    previous: TicketFormState,
    formData: FormData,
  ) => Promise<TicketFormState>;
  categories: Category[];
  initialValues: TicketInput;
  submitLabel: string;
  cancelHref: string;
  showPriority?: boolean;
};

const inputClass = "field";

export default function TicketForm({
  action,
  categories,
  initialValues,
  submitLabel,
  cancelHref,
  showPriority = true,
}: TicketFormProps) {
  const [state, formAction, isPending] = useActionState(action, {
    values: initialValues,
  });

  const values = state.values;

  function errorFor(field: TicketFormField) {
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

  function describedBy(field: TicketFormField) {
    return state.fieldErrors?.[field] ? `${field}-error` : undefined;
  }

  return (
    <form
      key={JSON.stringify(values)}
      action={formAction}
      className="card space-y-5 p-6"
    >
      {state.error && (
        <p role="alert" className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {state.error}
        </p>
      )}

      <div>
        <label htmlFor="title" className="mb-1 block text-sm font-medium">
          Title
        </label>
        <input
          id="title"
          name="title"
          defaultValue={values.title}
          required
          maxLength={150}
          aria-invalid={Boolean(state.fieldErrors?.title)}
          aria-describedby={describedBy("title")}
          className={inputClass}
        />
        {errorFor("title")}
      </div>

      <div>
        <label htmlFor="description" className="mb-1 block text-sm font-medium">
          Description
        </label>
        <textarea
          id="description"
          name="description"
          defaultValue={values.description}
          required
          maxLength={5000}
          rows={6}
          aria-invalid={Boolean(state.fieldErrors?.description)}
          aria-describedby={describedBy("description")}
          className={inputClass}
        />
        {errorFor("description")}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="categoryId"
            className="mb-1 block text-sm font-medium"
          >
            Category
          </label>
          <select
            id="categoryId"
            name="categoryId"
            defaultValue={values.categoryId}
            required
            aria-invalid={Boolean(state.fieldErrors?.categoryId)}
            aria-describedby={describedBy("categoryId")}
            className={inputClass}
          >
            <option value="" disabled>
              Choose a category
            </option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
          {errorFor("categoryId")}
        </div>

        {showPriority && (
          <div>
            <label
              htmlFor="priority"
              className="mb-1 block text-sm font-medium"
            >
              Priority
            </label>
            <select
              id="priority"
              name="priority"
              defaultValue={values.priority}
              aria-invalid={Boolean(state.fieldErrors?.priority)}
              aria-describedby={describedBy("priority")}
              className={inputClass}
            >
              {TICKET_PRIORITIES.map((priority) => (
                <option key={priority} value={priority}>
                  {formatLabel(priority)}
                </option>
              ))}
            </select>
            {errorFor("priority")}
          </div>
        )}
      </div>

      <div className="flex items-center gap-3">
        <button
          type="submit"
          disabled={isPending}
          className="btn-primary"
        >
          {isPending ? "Saving..." : submitLabel}
        </button>
        <Link
          href={cancelHref}
          className="btn-secondary"
        >
          Cancel
        </Link>
      </div>
    </form>
  );
}
