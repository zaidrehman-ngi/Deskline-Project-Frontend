"use client";

import { useEffect } from "react";
import ErrorState from "@/components/ui/error-state";

type ErrorPageProps = {
  error: unknown;
  retry: () => void;
};

export default function ErrorPage({ error, retry }: ErrorPageProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <ErrorState
      message="This page could not be loaded. Please try again."
      onRetry={retry}
    />
  );
}
