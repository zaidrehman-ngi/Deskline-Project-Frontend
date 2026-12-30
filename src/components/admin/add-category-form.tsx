"use client";

import { useState, useTransition, type FormEvent } from "react";
import { addCategory } from "@/actions/categories";

export default function AddCategoryForm() {
  const [name, setName] = useState("");
  const [error, setError] = useState<string>();
  const [isPending, startTransition] = useTransition();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(undefined);
    startTransition(async () => {
      const result = await addCategory(name);
      if (result.error) {
        setError(result.error);
        return;
      }
      setName("");
    });
  }

  return (
    <form onSubmit={handleSubmit} className="card space-y-2 p-4">
      <label htmlFor="category-name" className="block text-sm font-medium">
        New category
      </label>
      <div className="flex gap-2">
        <input
          id="category-name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          maxLength={50}
          placeholder="For example: Printers"
          disabled={isPending}
          className="field flex-1"
        />
        <button type="submit" disabled={isPending} className="btn-primary">
          {isPending ? "Adding..." : "Add category"}
        </button>
      </div>
      {error && (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}
    </form>
  );
}
