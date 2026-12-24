import Link from "next/link";

export default function TicketNotFound() {
  return (
    <div className="card p-10 text-center">
      <h1 className="text-lg font-semibold">Ticket not found</h1>
      <p className="mt-1 text-gray-600">
        This ticket does not exist or you do not have access to it.
      </p>
      <Link
        href="/tickets"
        className="btn-secondary mt-4"
      >
        Back to tickets
      </Link>
    </div>
  );
}
