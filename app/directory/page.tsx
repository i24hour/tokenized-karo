import type { Metadata } from "next";
import { Suspense } from "react";

import { DirectoryExplorer } from "@/components/directory-explorer";
import { count } from "@/lib/format";
import { directoryStats } from "@/lib/parcels";

export const metadata: Metadata = {
  title: "Directory",
  description:
    "Search the Tokenized Karo sample directory: parcels across India, with area, use, and the price of one unit.",
};

export default function DirectoryPage() {
  const stats = directoryStats();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 md:px-6 md:py-14">
      <p className="text-[0.68rem] font-medium tracking-[0.2em] text-muted-foreground uppercase">
        The directory
      </p>
      <h1 className="mt-2 max-w-3xl font-heading text-[clamp(2.6rem,6vw,4.8rem)] leading-[0.95] tracking-tight text-balance">
        Every parcel in this edition.
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
        {count(stats.parcels)} records across {count(stats.states)} states. Filter by state or use,
        or search a district. Open a record to buy units.
      </p>
      <div className="mt-8">
        <Suspense fallback={<DirectoryFallback />}>
          <DirectoryExplorer />
        </Suspense>
      </div>
    </div>
  );
}

function DirectoryFallback() {
  return (
    <div aria-busy="true" className="space-y-4">
      <div className="h-11 animate-pulse bg-muted" />
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="h-64 animate-pulse bg-muted" />
        <div className="h-64 animate-pulse bg-muted" />
        <div className="h-64 animate-pulse bg-muted" />
        <div className="h-64 animate-pulse bg-muted" />
      </div>
    </div>
  );
}
