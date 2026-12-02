import type { Metadata } from "next";
import Link from "next/link";

import { EfSeal } from "@/components/ef-seal";
import { buttonVariants } from "@/components/ui/button";
import { acresLabel, count, inr, sqmLabel } from "@/lib/format";
import {
  SQM_PER_UNIT,
  parcelBySlug,
  tokens,
  unitPrice,
} from "@/lib/parcels";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "How a unit works",
  description:
    "How Tokenized Karo divides a parcel into equal digital units, what a holding slip is, and what this sample edition does not do.",
};

const exampleUnits = 10;

export default function HowItWorksPage() {
  const example = parcelBySlug("alibaug-salt-wind");
  const supply = tokens(example);
  const price = unitPrice(example);
  const compared = [
    parcelBySlug("jaisalmer-dune-margin"),
    parcelBySlug("ludhiana-wheat-square"),
    parcelBySlug("gurugram-south-farmhouse"),
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 md:px-6 md:py-14">
      <p className="text-[0.68rem] font-medium tracking-[0.2em] text-muted-foreground uppercase">
        The rule of the directory
      </p>
      <h1 className="mt-3 max-w-3xl font-heading text-[clamp(2.7rem,6vw,5.2rem)] leading-[0.95] tracking-tight text-balance">
        One unit. The same size. Wherever it sits.
      </h1>
      <p lang="hi" className="mt-4 font-devanagari text-xl text-muted-foreground">
        ज़मीन का डिजिटल डायरेक्टरी।
      </p>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-pretty">
        Karo means do it. Tokenized Karo is the directory that does the dividing: a parcel of land
        is written down, cut into equal units, and offered so a person can hold a piece without
        buying the whole field.
      </p>

      <ol className="mt-12 divide-y divide-border border-y border-border">
        <Rule
          index="01"
          title="The record comes first"
          body="A parcel enters the directory with a district, a locality, an area, and a use. Soil, water, and access are part of the record, because a unit is only as clear as the ground it refers to."
        />
        <Rule
          index="02"
          title="The parcel is cut into thousandths of an acre"
          body={`Every parcel, from a dune margin in Jaisalmer to a farmhouse plot in Gurugram, is divided at the same rate: ${count(1000)} units an acre. One unit is ${sqmLabel(SQM_PER_UNIT)}. The price is the directory value of that acre, split across those units.`}
        />
        <Rule
          index="03"
          title="You buy units, and a slip is written"
          body="You choose how many units, and the name they should be held in. This edition writes a holding slip on your device. You can open it later, buy more, or release it. Releasing puts the units back among the open count."
        />
        <Rule
          index="04"
          title="The directory stays public"
          body="Anyone can read a record. Holdings are yours, on the device that made the purchase. The sample edition does not publish your name."
        />
      </ol>

      <section className="mt-14 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div>
          <p className="text-[0.68rem] font-medium tracking-[0.2em] text-muted-foreground uppercase">
            A worked record
          </p>
          <h2 className="mt-2 font-heading text-4xl tracking-tight">{example.name}</h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
            {example.district}, {example.state}. {example.summary}
          </p>
          <dl className="mt-6 grid gap-px bg-border sm:grid-cols-2">
            <Figure label="Area" value={acresLabel(example.acres)} />
            <Figure label="Units" value={count(supply)} />
            <Figure label="Each unit" value={sqmLabel(SQM_PER_UNIT)} />
            <Figure label="Price of one" value={inr(price)} />
            <Figure
              label={`${count(exampleUnits)} units`}
              value={inr(price * exampleUnits)}
            />
            <Figure
              label={`${count(exampleUnits)} units cover`}
              value={sqmLabel(exampleUnits * SQM_PER_UNIT)}
            />
          </dl>
          <Link
            href={`/directory/${example.slug}`}
            className={cn(buttonVariants(), "mt-6 inline-flex h-11 px-5")}
          >
            Open this record
          </Link>
        </div>
        <aside className="border border-dashed border-foreground/30 bg-card p-5">
          <p className="font-mono text-[11px] tracking-[0.14em] text-muted-foreground">
            {example.plotNo}
          </p>
          <p className="mt-3 font-heading text-3xl leading-none">{example.name}</p>
          <p className="mt-3 text-sm leading-relaxed">
            {count(exampleUnits)} units would be {sqmLabel(exampleUnits * SQM_PER_UNIT)} — a small
            room’s worth of the Revdanda parcel — recorded at {inr(price * exampleUnits)}.
          </p>
          <p className="mt-4 text-sm text-muted-foreground">
            The other {count(supply - exampleUnits)} units stay in the directory, open or already
            spoken for.
          </p>
        </aside>
      </section>

      <section className="mt-14">
        <p className="text-[0.68rem] font-medium tracking-[0.2em] text-muted-foreground uppercase">
          Same unit, different ground
        </p>
        <h2 className="mt-2 max-w-2xl font-heading text-4xl tracking-tight">
          The size never moves. The price does.
        </h2>
        <div className="mt-6 overflow-x-auto border border-border">
          <table className="w-full min-w-[36rem] text-left text-sm">
            <caption className="sr-only">
              Three parcels with the same unit size and different unit prices
            </caption>
            <thead className="bg-muted/60 text-[0.68rem] tracking-[0.14em] text-muted-foreground uppercase">
              <tr>
                <th scope="col" className="px-4 py-3 font-medium">
                  Parcel
                </th>
                <th scope="col" className="px-4 py-3 font-medium">
                  Place
                </th>
                <th scope="col" className="px-4 py-3 text-right font-medium">
                  Unit size
                </th>
                <th scope="col" className="px-4 py-3 text-right font-medium">
                  Unit price
                </th>
              </tr>
            </thead>
            <tbody>
              {compared.map((parcel) => (
                <tr key={parcel.slug} className="border-t border-border">
                  <th scope="row" className="px-4 py-3 font-heading text-lg font-normal">
                    <Link href={`/directory/${parcel.slug}`} className="hover:underline">
                      {parcel.name}
                    </Link>
                  </th>
                  <td className="px-4 py-3 text-muted-foreground">
                    {parcel.district}, {parcel.state}
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums">{sqmLabel(SQM_PER_UNIT)}</td>
                  <td className="px-4 py-3 text-right tabular-nums">{inr(unitPrice(parcel))}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-14 grid gap-8 border border-foreground/15 bg-card p-6 md:grid-cols-[auto_minmax(0,1fr)] md:p-8">
        <EfSeal className="size-20" />
        <div>
          <h2 className="font-heading text-3xl tracking-tight">Backed by EF</h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed">
            Tokenized Karo is backed by EF. That backing supports the directory — listing parcels,
            keeping a public record, and letting a person buy units in small equal sizes. It is not
            a title guarantee, not a promise that a unit can be exchanged for a deed, and not a view
            on whether the price will rise.
          </p>
        </div>
      </section>

      <section className="mt-14 max-w-2xl">
        <h2 className="font-heading text-3xl tracking-tight">What this edition does not do</h2>
        <ul className="mt-4 space-y-3 text-sm leading-relaxed">
          <li>It does not take payment. The amount on a slip is a recorded directory price.</li>
          <li>
            It does not transfer title, mutate a jamabandi or a 7/12 extract, or create a right in
            land. Those records stay with the state.
          </li>
          <li>
            It does not promise rent, a harvest, or a higher price later. The record describes the
            ground. It does not forecast it.
          </li>
        </ul>
        <Link href="/directory" className={cn(buttonVariants(), "mt-8 inline-flex h-11 px-5")}>
          Browse the directory
        </Link>
      </section>
    </div>
  );
}

function Rule({ index, title, body }: { index: string; title: string; body: string }) {
  return (
    <li className="grid gap-3 py-6 sm:grid-cols-[4rem_minmax(0,1fr)]">
      <p className="font-mono text-sm tracking-[0.14em] text-stamp">{index}</p>
      <div>
        <h2 className="font-heading text-2xl tracking-tight">{title}</h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-pretty">{body}</p>
      </div>
    </li>
  );
}

function Figure({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-background p-4">
      <dt className="text-[0.68rem] tracking-[0.14em] text-muted-foreground uppercase">{label}</dt>
      <dd className="mt-1 font-heading text-2xl tabular-nums">{value}</dd>
    </div>
  );
}
