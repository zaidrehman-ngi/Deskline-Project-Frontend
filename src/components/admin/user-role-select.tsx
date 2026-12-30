"use client";

import { useState, useTransition } from "react";
import { changeUserRole } from "@/actions/users";
import type { Role } from "@/lib/types";
import { formatLabel } from "@/utils/format-label";

const ROLES: Role[] = ["REQUESTER", "AGENT", "ADMIN"];

type UserRoleSelectProps = {
  userId: string;
  role: Role;
};

export default function UserRoleSelect({ userId, role }: UserRoleSelectProps) {
  const [value, setValue] = useState(role);
  const [error, setError] = useState<string>();
  const [isPending, startTransition] = useTransition();

  function handleChange(next: Role) {
    setValue(next);
    setError(undefined);
    startTransition(async () => {
      const result = await changeUserRole(userId, next);
      if (result.error) {
        setError(result.error);
        setValue(role);
      }
    });
  }

  return (
    <div className="space-y-1">
      <select
        aria-label="Role"
        value={value}
        disabled={isPending}
        onChange={(event) => handleChange(event.target.value as Role)}
        className="field w-auto"
      >
        {ROLES.map((option) => (
          <option key={option} value={option}>
            {formatLabel(option)}
          </option>
        ))}
      </select>
      {error && (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
