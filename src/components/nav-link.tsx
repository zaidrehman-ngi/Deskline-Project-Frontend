"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type NavLinkProps = {
  href: string;
  exclude?: string;
  children: React.ReactNode;
};

export default function NavLink({ href, exclude, children }: NavLinkProps) {
  const pathname = usePathname();
  const isActive =
    (pathname === href || pathname.startsWith(`${href}/`)) &&
    !(exclude && pathname.startsWith(exclude));

  return (
    <Link
      href={href}
      aria-current={isActive ? "page" : undefined}
      className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
        isActive
          ? "bg-blue-50 text-blue-700"
          : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
      }`}
    >
      {children}
    </Link>
  );
}
