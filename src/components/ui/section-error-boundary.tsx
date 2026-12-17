"use client";

import { catchError, type ErrorInfo } from "next/error";
import ErrorState from "./error-state";

type SectionErrorProps = {
  message: string;
};

function SectionError({ message }: SectionErrorProps, { retry }: ErrorInfo) {
  return <ErrorState message={message} onRetry={retry} />;
}

export default catchError(SectionError);
