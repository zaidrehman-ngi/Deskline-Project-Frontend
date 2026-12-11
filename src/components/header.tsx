import Link from "next/link";

export default function Header() {
  return (
    <header className="border-b bg-white">
      <nav className="mx-auto flex max-w-5xl items-center gap-6 px-4 py-3">
        <Link href="/" className="text-lg font-semibold">
          Deskline
        </Link>
        <Link href="/tickets" className="text-gray-600 hover:text-black">
          Tickets
        </Link>
      </nav>
    </header>
  );
}
