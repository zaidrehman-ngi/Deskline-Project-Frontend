"use client";

type ErrorStateProps = {
  title?: string;
  message?: string;
  onRetry: () => void;
};

export default function ErrorState({
  title = "Something went wrong",
  message = "Please try again.",
  onRetry,
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className="rounded border border-red-200 bg-red-50 p-6 text-center"
    >
      <h2 className="font-semibold text-red-800">{title}</h2>
      <p className="mt-1 text-sm text-red-700">{message}</p>
      <button
        type="button"
        onClick={onRetry}
        className="mt-3 rounded border border-red-300 bg-white px-4 py-2 text-sm text-red-700 hover:bg-red-100"
      >
        Try again
      </button>
    </div>
  );
}
