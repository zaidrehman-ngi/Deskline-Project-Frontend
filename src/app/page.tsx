import Link from "next/link";

export default function Home() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Welcome to Deskline</h1>
      <p className="text-gray-600">
        Raise IT issues and track them until they are fixed.
      </p>
      <Link
        href="/tickets"
        className="inline-block rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
      >
        View tickets
      </Link>
    </div>
  );
}
