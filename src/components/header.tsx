import Link from "next/link";
import { Suspense } from "react";
import HeaderNav from "./header-nav";

export default function Header() {
  return (
    <header className="sticky top-0 z-10 border-b bg-white/90 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-4">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-sm font-bold text-white">
            D
          </span>
          <span className="text-lg font-semibold tracking-tight">Deskline</span>
        </Link>
        <Suspense fallback={null}>
          <HeaderNav />
        </Suspense>
      </nav>
    </header>
  );
}
