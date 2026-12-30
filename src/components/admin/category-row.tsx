"use client";

import { useState, useTransition } from "react";
import { removeCategory, renameCategory } from "@/actions/categories";
import type { Category } from "@/lib/types";

type CategoryRowProps = {
  category: Category;
};

export default function CategoryRow({ category }: CategoryRowProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(category.name);
  const [error, setError] = useState<string>();
  const [isPending, startTransition] = useTransition();

  function startEditing() {
    setName(category.name);
    setError(undefined);
    setIsEditing(true);
  }

  function cancelEditing() {
    setError(undefined);
    setIsEditing(false);
  }

  function handleSave() {
    setError(undefined);
    startTransition(async () => {
      const result = await renameCategory(category.id, name);
      if (result.error) {
        setError(result.error);
        return;
      }
      setIsEditing(false);
    });
  }

  function handleDelete() {
    if (!window.confirm(`Delete the category "${category.name}"?`)) {
      return;
    }

    setError(undefined);
    startTransition(async () => {
      const result = await removeCategory(category.id);
      if (result.error) {
        setError(result.error);
      }
    });
  }

  return (
    <tr className="border-b last:border-b-0 align-middle">
      <td className="px-4 py-3">
        {isEditing ? (
          <input
            aria-label="Category name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            maxLength={50}
            disabled={isPending}
            className="field"
          />
        ) : (
          <span className="font-medium text-gray-900">{category.name}</span>
        )}
        {error && (
          <p role="alert" className="mt-1 text-sm text-red-600">
            {error}
          </p>
        )}
      </td>
      <td className="px-4 py-3">
        <div className="flex justify-end gap-2">
          {isEditing ? (
            <>
              <button
                type="button"
                onClick={handleSave}
                disabled={isPending}
                className="btn-primary"
              >
                {isPending ? "Saving..." : "Save"}
              </button>
              <button
                type="button"
                onClick={cancelEditing}
                disabled={isPending}
                className="btn-secondary"
              >
                Cancel
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={startEditing}
                disabled={isPending}
                className="btn-secondary"
              >
                Rename
              </button>
              <button
                type="button"
                onClick={handleDelete}
                disabled={isPending}
                className="btn-danger"
              >
                {isPending ? "Deleting..." : "Delete"}
              </button>
            </>
          )}
        </div>
      </td>
    </tr>
  );
}
