"use client";

import Link from "next/link";

import { useHoldings } from "@/hooks/use-holdings";
import { acresLabel, count, inr } from "@/lib/format";
import { openUnits, unitsHeld } from "@/lib/holdings";
import { landUseMeta } from "@/lib/land-use";
import { tokens, unitPrice, type Parcel } from "@/lib/parcels";

export function ParcelCard({ parcel }: { parcel: Parcel }) {
  const { holdings, ready } = useHoldings();
  const open = openUnits(parcel, holdings, ready);
  const held = ready ? unitsHeld(holdings, parcel.slug) : 0;
  const supply = tokens(parcel);
  const spoken = Math.min(100, Math.max(0, ((supply - open) / supply) * 100));
  const use = landUseMeta[parcel.use];

  return (
    <Link
      href={`/directory/${parcel.slug}`}
      className="group flex h-full flex-col border border-border bg-card transition-colors hover:border-foreground/35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      <div className="flex items-center justify-between gap-3 px-4 py-2.5">
        <span className="font-mono text-[11px] tracking-[0.12em] text-muted-foreground">
          {parcel.plotNo}
        </span>
        <span className="inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.14em] uppercase">
          <span
            className="size-2 rounded-full border border-foreground/20"
            style={{ background: use.swatch }}
          />
          {use.label}
        </span>
      </div>
      <span className="h-1.5 w-full" style={{ background: use.swatch }} />
      <div className="flex flex-1 flex-col px-4 py-4">
        <h3 className="font-heading text-[1.65rem] leading-[1.05] tracking-tight text-balance">
          {parcel.name}
        </h3>
        <p className="mt-2 text-sm text-muted-foreground">
          {parcel.locality}, {parcel.district}
          <span className="text-foreground/30"> · </span>
          {parcel.state}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-pretty">{parcel.summary}</p>
        {held > 0 ? (
          <p className="mt-3 text-sm text-primary">You hold {count(held)} units</p>
        ) : null}
        <div className="mt-auto pt-4">
          <div className="mb-3 h-1 bg-muted">
            <div className="h-full bg-primary" style={{ width: `${spoken}%` }} />
          </div>
          <dl className="grid grid-cols-3 gap-2 text-sm">
            <div>
              <dt className="text-[11px] tracking-[0.12em] text-muted-foreground uppercase">
                Area
              </dt>
              <dd className="mt-0.5 tabular-nums">{acresLabel(parcel.acres)}</dd>
            </div>
            <div>
              <dt className="text-[11px] tracking-[0.12em] text-muted-foreground uppercase">
                A unit
              </dt>
              <dd className="mt-0.5 tabular-nums">{inr(unitPrice(parcel))}</dd>
            </div>
            <div>
              <dt className="text-[11px] tracking-[0.12em] text-muted-foreground uppercase">
                Open
              </dt>
              <dd className="mt-0.5 tabular-nums">{count(open)}</dd>
            </div>
          </dl>
        </div>
      </div>
    </Link>
  );
}
