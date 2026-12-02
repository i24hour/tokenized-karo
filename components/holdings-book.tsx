"use client";

import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";

import { Button, buttonVariants } from "@/components/ui/button";
import { useHoldings } from "@/hooks/use-holdings";
import { count, inr, longDateTime, sqmLabel } from "@/lib/format";
import { readHoldings, writeHoldings, type Holding } from "@/lib/holdings";
import { getParcel, SQM_PER_UNIT } from "@/lib/parcels";
import { cn } from "@/lib/utils";

export function HoldingsBook() {
  const { holdings, ready, unreadable } = useHoldings();
  const [pendingId, setPendingId] = useState<string | null>(null);

  if (!ready) {
    return (
      <div aria-busy="true" className="space-y-3">
        <div className="h-8 w-40 animate-pulse bg-muted" />
        <div className="h-36 animate-pulse bg-muted" />
        <div className="h-36 animate-pulse bg-muted" />
      </div>
    );
  }

  if (unreadable) {
    return (
      <div className="border border-destructive/40 bg-card px-5 py-8" role="alert">
        <h2 className="font-heading text-3xl tracking-tight">The slips could not be read.</h2>
        <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted-foreground">
          Something is stored on this device under the holdings key, and it is not a holding slip
          this edition understands. New purchases are held back so that record is not overwritten.
        </p>
      </div>
    );
  }

  if (holdings.length === 0) {
    return (
      <div className="border border-dashed border-foreground/25 px-6 py-16">
        <h2 className="font-heading text-4xl tracking-tight">No units yet.</h2>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
          When you buy units, the slip is written here, on this device. The directory is open.
        </p>
        <Link href="/directory" className={cn(buttonVariants(), "mt-6 inline-flex h-11 px-5")}>
          Browse the directory
        </Link>
      </div>
    );
  }

  const units = holdings.reduce((sum, holding) => sum + holding.units, 0);
  const amount = holdings.reduce((sum, holding) => sum + holding.units * holding.unitPriceInr, 0);

  function release(id: string) {
    const snapshot = readHoldings();
    if (snapshot.unreadable) return;
    const next = snapshot.holdings.filter((holding) => holding.id !== id);
    const saved = writeHoldings(next);
    if (!saved.ok) {
      toast.error("The slip could not be released.");
      return;
    }
    setPendingId(null);
    toast.success("Units released");
  }

  return (
    <div>
      <dl className="grid grid-cols-3 gap-px bg-border">
        <div className="bg-background p-4">
          <dt className="text-[0.68rem] tracking-[0.16em] text-muted-foreground uppercase">Slips</dt>
          <dd className="mt-1 font-heading text-3xl tabular-nums">{count(holdings.length)}</dd>
        </div>
        <div className="bg-background p-4">
          <dt className="text-[0.68rem] tracking-[0.16em] text-muted-foreground uppercase">Units</dt>
          <dd className="mt-1 font-heading text-3xl tabular-nums">{count(units)}</dd>
        </div>
        <div className="bg-background p-4">
          <dt className="text-[0.68rem] tracking-[0.16em] text-muted-foreground uppercase">Recorded</dt>
          <dd className="mt-1 font-heading text-3xl tabular-nums">{inr(amount)}</dd>
        </div>
      </dl>
      <p className="mt-3 text-sm text-muted-foreground">
        {sqmLabel(units * SQM_PER_UNIT)} across these slips. The recorded amount was not charged.
      </p>
      <ul className="mt-8 space-y-4">
        {holdings
          .slice()
          .sort((a, b) => (a.reservedAt < b.reservedAt ? 1 : -1))
          .map((holding) => (
            <li key={holding.id}>
              <Slip
                holding={holding}
                pending={pendingId === holding.id}
                onAsk={() => setPendingId(holding.id)}
                onCancel={() => setPendingId(null)}
                onRelease={() => release(holding.id)}
              />
            </li>
          ))}
      </ul>
    </div>
  );
}

function Slip({
  holding,
  pending,
  onAsk,
  onCancel,
  onRelease,
}: {
  holding: Holding;
  pending: boolean;
  onAsk: () => void;
  onCancel: () => void;
  onRelease: () => void;
}) {
  const parcel = getParcel(holding.slug);
  return (
    <article className="border border-dashed border-foreground/30 bg-card p-4 sm:p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="text-[0.68rem] font-medium tracking-[0.16em] text-muted-foreground uppercase">
          Holding slip
        </p>
        <p className="font-mono text-xs">{holding.id}</p>
      </div>
      <h2 className="mt-3 font-heading text-3xl leading-none tracking-tight">
        {parcel ? (
          <Link href={`/directory/${parcel.slug}`} className="hover:underline">
            {holding.parcelName}
          </Link>
        ) : (
          holding.parcelName
        )}
      </h2>
      <p className="mt-2 text-sm text-muted-foreground">
        {holding.plotNo}
        <span className="text-foreground/30"> · </span>
        {holding.place}
      </p>
      {!parcel ? (
        <p className="mt-2 text-sm text-destructive">This record is no longer in the directory.</p>
      ) : null}
      <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <dt className="text-muted-foreground">Holder</dt>
          <dd>{holding.holderName}</dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Units</dt>
          <dd className="tabular-nums">
            {count(holding.units)} · {sqmLabel(holding.units * SQM_PER_UNIT)}
          </dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Recorded amount</dt>
          <dd className="tabular-nums">{inr(holding.units * holding.unitPriceInr)}</dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Recorded</dt>
          <dd>{longDateTime(holding.reservedAt)}</dd>
        </div>
      </dl>
      <div className="mt-4 flex flex-wrap gap-2">
        {pending ? (
          <>
            <Button type="button" variant="destructive" onClick={onRelease}>
              Release these units
            </Button>
            <Button type="button" variant="outline" onClick={onCancel}>
              Keep them
            </Button>
          </>
        ) : (
          <Button type="button" variant="outline" onClick={onAsk}>
            Release
          </Button>
        )}
      </div>
    </article>
  );
}
