import { notFound } from "next/navigation";
import { RoleBadge } from "@/components/ui/badge";
import { getCurrentUser } from "@/lib/session";
import { getUsers } from "@/services/users.service";
import { formatDate } from "@/utils/format-date";
import UserRoleSelect from "./user-role-select";

const columns = ["Name", "Email", "Role", "Joined"];

export default async function UsersList() {
  const currentUser = await getCurrentUser();
  if (currentUser?.role !== "ADMIN") {
    notFound();
  }

  const users = await getUsers();

  if (users.length === 0) {
    return (
      <div className="card p-10 text-center">
        <p className="text-gray-600">No users yet.</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <p className="text-sm text-gray-500">
        A new role takes effect on the server straight away. The user sees
        their new menu the next time they log in.
      </p>
      <div className="card overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="border-b bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
            <tr>
              {columns.map((column) => (
                <th key={column} className="px-4 py-3 font-medium">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="border-b last:border-b-0 align-middle">
                <td className="px-4 py-3 font-medium text-gray-900">
                  {user.name}
                </td>
                <td className="px-4 py-3 text-gray-600">{user.email}</td>
                <td className="px-4 py-3">
                  {user.id === currentUser.id ? (
                    <span className="flex items-center gap-2">
                      <RoleBadge role={user.role} />
                      <span className="text-xs text-gray-500">You</span>
                    </span>
                  ) : (
                    <UserRoleSelect userId={user.id} role={user.role} />
                  )}
                </td>
                <td className="whitespace-nowrap px-4 py-3 text-gray-600">
                  {formatDate(user.createdAt)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
