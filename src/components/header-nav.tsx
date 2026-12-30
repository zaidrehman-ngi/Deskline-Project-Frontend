import Link from "next/link";
import { logout } from "@/actions/auth";
import { getCurrentUser } from "@/lib/session";
import NavLink from "./nav-link";
import { RoleBadge } from "./ui/badge";

export default async function HeaderNav() {
  const user = await getCurrentUser();

  if (!user) {
    return (
      <div className="ml-auto flex items-center gap-2">
        <NavLink href="/login">Log in</NavLink>
        <Link href="/register" className="btn-primary">
          Register
        </Link>
      </div>
    );
  }

  const ticketsLabel = user.role === "REQUESTER" ? "My tickets" : "All tickets";

  return (
    <>
      <div className="flex items-center gap-1">
        <NavLink href="/tickets" exclude="/tickets/new">
          {ticketsLabel}
        </NavLink>
        <NavLink href="/tickets/new">New ticket</NavLink>
        <NavLink href="/assistant">Assistant</NavLink>
        {user.role === "ADMIN" && (
          <>
            <NavLink href="/admin/categories">Categories</NavLink>
            <NavLink href="/admin/users">Users</NavLink>
          </>
        )}
      </div>
      <div className="ml-auto flex items-center gap-3">
        <RoleBadge role={user.role} />
        <form action={logout}>
          <button type="submit" className="btn-secondary px-3 py-1.5">
            Log out
          </button>
        </form>
      </div>
    </>
  );
}
