import Link from "next/link";

const features = [
  {
    title: "Raise a ticket",
    text: "Describe the problem once, pick a category, and it lands in the IT queue.",
  },
  {
    title: "Track it to the end",
    text: "See the status, who is working on it, and every comment in one place.",
  },
  {
    title: "Ask the assistant",
    text: "Get quick answers about your own tickets without waiting for a person.",
  },
];

export default function Home() {
  return (
    <div className="space-y-12 py-8">
      <section className="mx-auto max-w-2xl space-y-5 text-center">
        <p className="text-sm font-medium text-blue-600">Internal IT support</p>
        <h1 className="text-4xl font-semibold tracking-tight text-gray-900">
          Welcome to Deskline
        </h1>
        <p className="text-lg text-gray-600">
          Raise IT issues and track them until they are fixed.
        </p>
        <div className="flex justify-center gap-3">
          <Link href="/tickets" className="btn-primary px-5 py-2.5">
            View tickets
          </Link>
          <Link href="/tickets/new" className="btn-secondary px-5 py-2.5">
            Raise a ticket
          </Link>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        {features.map((feature) => (
          <div key={feature.title} className="card p-5">
            <h2 className="font-semibold">{feature.title}</h2>
            <p className="mt-1 text-sm text-gray-600">{feature.text}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
