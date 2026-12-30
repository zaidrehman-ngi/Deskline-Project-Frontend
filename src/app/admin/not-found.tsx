import Link from "next/link";

export default function AdminNotFound() {
  return (
    <div className="card p-10 text-center">
      <h1 className="text-lg font-semibold">Page not found</h1>
      <p className="mt-1 text-gray-600">
        This page does not exist or you do not have access to it.
      </p>
      <Link href="/tickets" className="btn-secondary mt-4">
        Back to tickets
      </Link>
    </div>
  );
}
