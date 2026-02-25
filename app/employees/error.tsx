"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function EmployeesError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className=" flex items-center justify-center h-screen py-8">
      <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-6">
        <h2 className="text-lg font-semibold text-destructive">
          Unable to load employees
        </h2>
        <p className="mt-2 text-muted-foreground">
          {error.message}
        </p>
        <Button
          variant="outline"
          size="sm"
          className="mt-4"
          onClick={reset}
        >
          Try again
        </Button>
      </div>
    </div>
  );
}
