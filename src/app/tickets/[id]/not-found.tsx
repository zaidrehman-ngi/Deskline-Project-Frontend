import Link from "next/link";

export default function TicketNotFound() {
  return (
    <div className="rounded border bg-white p-8 text-center">
      <h1 className="text-lg font-semibold">Ticket not found</h1>
      <p className="mt-1 text-gray-600">
        This ticket does not exist or you do not have access to it.
      </p>
      <Link
        href="/tickets"
        className="mt-3 inline-block text-sm text-blue-600 hover:underline"
      >
        Back to tickets
      </Link>
    </div>
  );
}
