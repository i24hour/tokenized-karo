import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function ParcelNotFound() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-20 md:px-6">
      <p className="text-[0.68rem] font-medium tracking-[0.2em] text-muted-foreground uppercase">
        No such record
      </p>
      <h1 className="mt-3 max-w-xl font-heading text-5xl leading-[0.95] tracking-tight">
        That directory name is not in this edition.
      </h1>
      <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted-foreground">
        The address does not match a parcel. The sample directory is finite, and this one is not on
        it.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link href="/directory" className={cn(buttonVariants(), "h-11 px-5")}>
          Browse the directory
        </Link>
        <Link
          href="/"
          className={cn(buttonVariants({ variant: "outline" }), "h-11 bg-card px-5")}
        >
          Go home
        </Link>
      </div>
    </div>
  );
}
