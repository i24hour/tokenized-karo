import type { ReactNode } from "react";
import Link from "next/link";

import { BuyPanel } from "@/components/buy-panel";
import { IndiaBoard } from "@/components/india-board";
import { buttonVariants } from "@/components/ui/button";
import { acresLabel, count, inr, inrCompact, longDate, sqmLabel } from "@/lib/format";
import { landUseMeta } from "@/lib/land-use";
import {
  SQM_PER_ACRE,
  SQM_PER_UNIT,
  parcelValue,
  tokens,
  unitPrice,
  type Parcel,
} from "@/lib/parcels";

export function ParcelView({ parcel }: { parcel: Parcel }) {
  const use = landUseMeta[parcel.use];
  const price = unitPrice(parcel);
  const supply = tokens(parcel);

  return (
    <article className="mx-auto max-w-6xl px-4 py-10 pb-28 md:px-6 md:py-14 lg:pb-14">
      <p className="text-[0.68rem] font-medium tracking-[0.18em] text-muted-foreground uppercase">
        <Link href="/directory" className="hover:text-foreground">
          Directory
        </Link>
        <span className="px-2 text-foreground/30">/</span>
        <Link href={`/directory?state=${parcel.stateCode}`} className="hover:text-foreground">
          {parcel.state}
        </Link>
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <p className="font-mono text-xs tracking-[0.14em]">{parcel.plotNo}</p>
        <p className="inline-flex items-center gap-1.5 text-sm">
          <span
            className="size-2 rounded-full border border-foreground/20"
            style={{ background: use.swatch }}
          />
          {use.label}
        </p>
      </div>
      <h1 className="mt-3 max-w-3xl font-heading text-[clamp(2.8rem,6vw,5.4rem)] leading-[0.92] tracking-tight text-balance">
        {parcel.name}
      </h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground">
        {parcel.summary}
      </p>

      <div className="mt-10 grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div>
          <dl className="grid sm:grid-cols-2 lg:grid-cols-3">
            <Fact label="Directory no." value={<span className="font-mono text-sm">{parcel.plotNo}</span>} />
            <Fact label="District" value={parcel.district} />
            <Fact label="Locality" value={parcel.locality} />
            <Fact label="State" value={parcel.state} />
            <Fact label="Use" value={use.label} />
            <Fact
              label="Area"
              value={
                <>
                  {acresLabel(parcel.acres)}
                  <span className="mt-0.5 block text-sm text-muted-foreground">
                    {sqmLabel(parcel.acres * SQM_PER_ACRE)}
                  </span>
                </>
              }
            />
            <Fact label="Units" value={count(supply)} />
            <Fact label="Each unit" value={sqmLabel(SQM_PER_UNIT)} />
            <Fact label="A unit costs" value={inr(price)} />
            <Fact label="Directory value" value={inrCompact(parcelValue(parcel))} />
            <Fact label="Open in this edition" value={count(parcel.available)} />
            <Fact label="Opened" value={longDate(parcel.openedOn)} />
          </dl>

          <section className="mt-10">
            <h2 className="text-[0.68rem] font-medium tracking-[0.18em] text-muted-foreground uppercase">
              The record
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-7 text-pretty">{parcel.record}</p>
          </section>

          <section className="mt-8 grid gap-px bg-border sm:grid-cols-3">
            <PlaceNote label="Soil" text={parcel.soil} />
            <PlaceNote label="Water" text={parcel.water} />
            <PlaceNote label="Access" text={parcel.access} />
          </section>

          <section className="mt-10 max-w-xl">
            <h2 className="text-[0.68rem] font-medium tracking-[0.18em] text-muted-foreground uppercase">
              Where it sits
            </h2>
            <div className="mt-3 border border-foreground/15 bg-card p-3">
              <IndiaBoard activeSlug={parcel.slug} showLegend={false} compact />
            </div>
          </section>
        </div>
        <aside className="lg:sticky lg:top-28">
          <BuyPanel parcel={parcel} />
        </aside>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-background/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur lg:hidden">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
          <div>
            <p className="text-[0.68rem] tracking-[0.14em] text-muted-foreground uppercase">One unit</p>
            <p className="text-lg tabular-nums">{inr(price)}</p>
          </div>
          <a href="#reserve" className={buttonVariants({ className: "h-11 px-4" })}>
            Buy units
          </a>
        </div>
      </div>
    </article>
  );
}

function Fact({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="border-t border-border py-3 pr-4">
      <dt className="text-[0.68rem] tracking-[0.14em] text-muted-foreground uppercase">{label}</dt>
      <dd className="mt-1 text-base">{value}</dd>
    </div>
  );
}

function PlaceNote({ label, text }: { label: string; text: string }) {
  return (
    <div className="bg-background p-4">
      <h3 className="text-[0.68rem] tracking-[0.16em] text-muted-foreground uppercase">{label}</h3>
      <p className="mt-2 text-sm leading-relaxed">{text}</p>
    </div>
  );
}
