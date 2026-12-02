import Link from "next/link";

import { IndiaBoard } from "@/components/india-board";
import { ParcelCard } from "@/components/parcel-card";
import { buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { acresLabel, count, inr } from "@/lib/format";
import { landUseMeta } from "@/lib/land-use";
import {
  directoryStats,
  featuredParcels,
  listStates,
  parcels,
  unitPrice,
} from "@/lib/parcels";
import { cn } from "@/lib/utils";

export default function HomePage() {
  const stats = directoryStats();
  const featured = featuredParcels();
  const states = listStates();
  const ledger = parcels.slice(0, 8);

  return (
    <div>
      <section className="border-b border-border">
        <div className="mx-auto grid max-w-6xl items-start gap-10 px-4 py-12 md:px-6 md:py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-center">
          <div>
            <p className="text-[0.68rem] font-medium tracking-[0.2em] text-muted-foreground uppercase">
              India&apos;s land, written as a directory
            </p>
            <h1 className="mt-4 font-heading text-[clamp(2.8rem,7vw,6.2rem)] leading-[0.9] tracking-[-0.035em] text-balance">
              The country,
              <span className="mt-1 block font-medium text-stamp italic">parcel by parcel.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty">
              Tokenized Karo lists land across India and divides each parcel into equal digital
              units. Read a record in Raigad or Ludhiana, then buy units in it — a thousandth of
              an acre at a time.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/directory" className={cn(buttonVariants(), "h-11 px-5")}>
                Open the directory
              </Link>
              <Link
                href="/how-it-works"
                className={cn(buttonVariants({ variant: "outline" }), "h-11 bg-card px-5")}
              >
                How a unit works
              </Link>
            </div>
            <form action="/directory" className="mt-6 flex flex-col gap-2 sm:flex-row">
              <label className="sr-only" htmlFor="home-search">
                Search parcels
              </label>
              <Input
                id="home-search"
                name="q"
                placeholder="Try Ludhiana, tea, or Goa"
                className="h-11 bg-card text-base"
              />
              <button type="submit" className={cn(buttonVariants(), "h-11 px-5")}>
                Search
              </button>
            </form>
            <dl className="mt-8 grid grid-cols-2 gap-px bg-border sm:grid-cols-4">
              <Stat label="Parcels" value={count(stats.parcels)} />
              <Stat label="States" value={count(stats.states)} />
              <Stat label="Listed ground" value={acresLabel(stats.acres)} />
              <Stat label="Cheapest unit" value={inr(stats.cheapest)} />
            </dl>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground">
              Sample edition, backed by EF. A unit is a directory holding, not a sale deed.
            </p>
          </div>
          <div className="relative border border-foreground/15 bg-card p-3 sm:p-4">
            <span className="pointer-events-none absolute top-2 left-2 size-3 border-t border-l border-foreground/40" />
            <span className="pointer-events-none absolute top-2 right-2 size-3 border-t border-r border-foreground/40" />
            <span className="pointer-events-none absolute bottom-2 left-2 size-3 border-b border-l border-foreground/40" />
            <span className="pointer-events-none absolute right-2 bottom-2 size-3 border-r border-b border-foreground/40" />
            <IndiaBoard />
            <div className="mt-3 flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-muted-foreground uppercase">
              <span>Board TK-IN-2026</span>
              <span>{count(stats.parcels)} records</span>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 md:px-6 md:py-16 lg:grid-cols-3">
          <Step
            index="01"
            title="Read the record"
            body="Every listing names a district, an area, a use, and how the land sits: soil, water, and the road that reaches it."
          />
          <Step
            index="02"
            title="Take equal units"
            body="A unit is always one-thousandth of an acre, about 4.05 m², wherever the parcel is. The price changes. The size does not."
          />
          <Step
            index="03"
            title="Keep the slip"
            body="Buying units writes a holding slip in your name, on this device. You can read it, add to it, or release it."
          />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 md:px-6 md:py-16">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-[0.68rem] font-medium tracking-[0.2em] text-muted-foreground uppercase">
              Open records
            </p>
            <h2 className="mt-2 font-heading text-4xl tracking-tight md:text-5xl">
              Four ways into the country
            </h2>
          </div>
          <Link href="/directory" className="hidden text-sm underline underline-offset-4 sm:inline">
            All {count(stats.parcels)} parcels
          </Link>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {featured.map((parcel) => (
            <ParcelCard key={parcel.slug} parcel={parcel} />
          ))}
        </div>
      </section>

      <section className="border-y border-border">
        <div className="mx-auto max-w-6xl px-4 py-14 md:px-6 md:py-16">
          <p className="text-[0.68rem] font-medium tracking-[0.2em] text-muted-foreground uppercase">
            By state
          </p>
          <h2 className="mt-2 max-w-xl font-heading text-4xl tracking-tight md:text-5xl">
            {count(stats.states)} states in this edition
          </h2>
          <ul className="mt-8 grid grid-cols-2 gap-px bg-border sm:grid-cols-3 lg:grid-cols-6">
            {states.map((state) => (
              <li key={state.code} className="bg-background">
                <Link
                  href={`/directory?state=${state.code}`}
                  className="flex h-full flex-col gap-2 p-3 hover:bg-card focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary"
                >
                  <span className="font-mono text-[10px] tracking-[0.16em] text-muted-foreground">
                    {state.code}
                  </span>
                  <span className="font-heading text-xl leading-tight">{state.name}</span>
                  <span className="text-xs text-muted-foreground">
                    {state.count} {state.count === 1 ? "parcel" : "parcels"}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 md:px-6 md:py-16">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-[0.68rem] font-medium tracking-[0.2em] text-muted-foreground uppercase">
              The ledger
            </p>
            <h2 className="mt-2 font-heading text-4xl tracking-tight md:text-5xl">
              Recently opened
            </h2>
          </div>
          <Link href="/directory" className="text-sm underline underline-offset-4">
            Full directory
          </Link>
        </div>
        <div className="mt-6 border-b border-border">
          <div className="hidden grid-cols-[1.4fr_1fr_0.8fr_0.6fr_0.7fr] gap-4 px-1 py-2 text-[0.68rem] tracking-[0.14em] text-muted-foreground uppercase md:grid">
            <span>Parcel</span>
            <span>Place</span>
            <span>Use</span>
            <span className="text-right">Area</span>
            <span className="text-right">Unit</span>
          </div>
          {ledger.map((parcel) => (
            <Link
              key={parcel.slug}
              href={`/directory/${parcel.slug}`}
              className="grid grid-cols-[1fr_auto] items-baseline gap-x-4 gap-y-1 border-t border-border px-1 py-3 hover:bg-card md:grid-cols-[1.4fr_1fr_0.8fr_0.6fr_0.7fr]"
            >
              <span>
                <span className="block font-heading text-xl leading-tight">{parcel.name}</span>
                <span className="font-mono text-[11px] text-muted-foreground">{parcel.plotNo}</span>
                <span className="block text-sm text-muted-foreground md:hidden">
                  {parcel.district}, {parcel.state}
                </span>
              </span>
              <span className="hidden md:block">
                {parcel.district}, {parcel.state}
              </span>
              <span className="hidden md:block">{landUseMeta[parcel.use].label}</span>
              <span className="hidden text-right tabular-nums md:block">{acresLabel(parcel.acres)}</span>
              <span className="text-right tabular-nums">{inr(unitPrice(parcel))}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-background p-4">
      <dt className="text-[0.68rem] tracking-[0.14em] text-muted-foreground uppercase">{label}</dt>
      <dd className="mt-1 font-heading text-2xl leading-none tracking-tight tabular-nums sm:text-3xl">
        {value}
      </dd>
    </div>
  );
}

function Step({ index, title, body }: { index: string; title: string; body: string }) {
  return (
    <div>
      <p className="font-mono text-xs tracking-[0.16em] text-stamp">{index}</p>
      <h2 className="mt-2 font-heading text-3xl tracking-tight">{title}</h2>
      <p className="mt-3 text-sm leading-relaxed text-pretty">{body}</p>
    </div>
  );
}
