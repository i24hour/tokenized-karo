"use client";

import { useEffect } from "react";

import { Button } from "@/components/ui/button";

export default function Error({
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
    <div className="mx-auto max-w-6xl px-4 py-20 md:px-6">
      <p className="text-[0.68rem] font-medium tracking-[0.2em] text-muted-foreground uppercase">
        The directory stalled
      </p>
      <h1 className="mt-3 max-w-xl font-heading text-5xl leading-[0.95] tracking-tight">
        This page could not be opened.
      </h1>
      <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted-foreground">
        Something went wrong while drawing the record. Trying again often clears it. Your holding
        slips, if you have any, stay on this device.
      </p>
      {error.digest ? (
        <p className="mt-3 font-mono text-xs text-muted-foreground">Reference {error.digest}</p>
      ) : null}
      <Button type="button" className="mt-8 h-11 px-5" onClick={() => reset()}>
        Try again
      </Button>
    </div>
  );
}
