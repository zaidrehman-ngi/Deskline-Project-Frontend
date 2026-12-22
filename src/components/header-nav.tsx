import Link from "next/link";
import { logout } from "@/actions/auth";
import { getCurrentUser } from "@/lib/session";
import { formatLabel } from "@/utils/format-label";

const linkClass = "text-gray-600 hover:text-black";

export default async function HeaderNav() {
  const user = await getCurrentUser();

  if (!user) {
    return (
      <div className="ml-auto flex items-center gap-6">
        <Link href="/login" className={linkClass}>
          Log in
        </Link>
        <Link href="/register" className={linkClass}>
          Register
        </Link>
      </div>
    );
  }

  const ticketsLabel = user.role === "REQUESTER" ? "My tickets" : "All tickets";

  return (
    <>
      <Link href="/tickets" className={linkClass}>
        {ticketsLabel}
      </Link>
      <Link href="/tickets/new" className={linkClass}>
        New ticket
      </Link>
      <Link href="/assistant" className={linkClass}>
        Assistant
      </Link>
      <div className="ml-auto flex items-center gap-4">
        <span className="rounded bg-gray-100 px-2 py-1 text-xs text-gray-700">
          {formatLabel(user.role)}
        </span>
        <form action={logout}>
          <button type="submit" className={linkClass}>
            Log out
          </button>
        </form>
      </div>
    </>
  );
}
