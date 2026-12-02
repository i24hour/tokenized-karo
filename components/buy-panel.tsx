"use client";

import Link from "next/link";
import { type FormEvent, useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useHoldings } from "@/hooks/use-holdings";
import { count, inr, sqmLabel } from "@/lib/format";
import {
  createSlipId,
  openUnits,
  readHoldings,
  unitsHeld,
  writeHoldings,
  type Holding,
} from "@/lib/holdings";
import { SQM_PER_UNIT, tokens, unitPrice, type Parcel } from "@/lib/parcels";

export function BuyPanel({ parcel }: { parcel: Parcel }) {
  const { holdings, ready } = useHoldings();
  const price = unitPrice(parcel);
  const open = openUnits(parcel, holdings, ready);
  const held = ready ? unitsHeld(holdings, parcel.slug) : 0;
  const [units, setUnits] = useState(1);
  const [name, setName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [slip, setSlip] = useState<Holding | null>(null);

  const total = Math.max(0, units) * price;
  const area = Math.max(0, units) * SQM_PER_UNIT;

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    const snapshot = readHoldings();
    if (snapshot.unreadable) {
      setError(
        "The slips already stored on this device could not be read. This purchase was not recorded.",
      );
      return;
    }
    const stillOpen = Math.max(0, parcel.available - unitsHeld(snapshot.holdings, parcel.slug));
    const holderName = name.trim();
    if (holderName.length < 2) {
      setError("Write the name that should appear on the slip.");
      return;
    }
    if (!Number.isInteger(units) || units < 1) {
      setError("Buy at least one unit.");
      return;
    }
    if (units > stillOpen) {
      setError(
        stillOpen === 0
          ? "No units are still open on this parcel."
          : `Only ${count(stillOpen)} units are still open on this parcel.`,
      );
      return;
    }
    const next: Holding = {
      id: createSlipId(),
      slug: parcel.slug,
      parcelName: parcel.name,
      plotNo: parcel.plotNo,
      place: `${parcel.district}, ${parcel.state}`,
      units,
      unitPriceInr: price,
      holderName,
      reservedAt: new Date().toISOString(),
    };
    const saved = writeHoldings([...snapshot.holdings, next]);
    if (!saved.ok) {
      setError("This browser refused to store the holding slip.");
      return;
    }
    setSlip(next);
    toast.success("Purchase recorded", {
      description: `${count(units)} units of ${parcel.name}`,
    });
  }

  if (slip) {
    const remaining = openUnits(parcel, holdings, ready);
    return (
      <section id="reserve" className="scroll-mt-28 border border-foreground/20 bg-card p-5" aria-live="polite">
        <p className="text-[0.68rem] font-medium tracking-[0.18em] text-muted-foreground uppercase">
          Purchase recorded
        </p>
        <h2 className="mt-2 font-heading text-4xl leading-none tracking-tight">{slip.holderName}</h2>
        <p className="mt-3 text-sm leading-relaxed">
          {count(slip.units)} units of {parcel.name}, {sqmLabel(slip.units * SQM_PER_UNIT)} of the
          parcel.
        </p>
        <dl className="mt-4 space-y-2 border-t border-dashed border-foreground/25 pt-4 text-sm">
          <div className="flex justify-between gap-3">
            <dt className="text-muted-foreground">Slip</dt>
            <dd className="font-mono">{slip.id}</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-muted-foreground">Recorded amount</dt>
            <dd className="tabular-nums">{inr(slip.units * slip.unitPriceInr)}</dd>
          </div>
        </dl>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          Nothing was charged. This sample edition keeps the slip on this device. It is not a sale
          deed.
        </p>
        <div className="mt-5 flex flex-col gap-2">
          <Button
            render={<Link href="/holdings" />}
            nativeButton={false}
            className="h-11"
          >
            Open your holdings
          </Button>
          {remaining > 0 ? (
            <Button
              type="button"
              variant="outline"
              className="h-11"
              onClick={() => {
                setSlip(null);
                setUnits(1);
              }}
            >
              Buy more of this parcel
            </Button>
          ) : (
            <p className="text-sm text-muted-foreground">No further units are open on this parcel.</p>
          )}
        </div>
      </section>
    );
  }

  if (ready && open === 0) {
    return (
      <section id="reserve" className="scroll-mt-28 border border-foreground/20 bg-card p-5">
        <p className="text-[0.68rem] font-medium tracking-[0.18em] text-muted-foreground uppercase">
          Buy units
        </p>
        <h2 className="mt-2 font-heading text-4xl leading-none tracking-tight">No units open</h2>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Every open unit on this parcel is already spoken for
          {held > 0 ? ", including the ones in your holdings" : ""}.
        </p>
        {held > 0 ? (
          <Button
            render={<Link href="/holdings" />}
            nativeButton={false}
            variant="outline"
            className="mt-5 h-11"
          >
            Review your holdings
          </Button>
        ) : null}
      </section>
    );
  }

  return (
    <section id="reserve" className="scroll-mt-28 border border-foreground/20 bg-card p-5">
      <p className="text-[0.68rem] font-medium tracking-[0.18em] text-muted-foreground uppercase">
        Buy units
      </p>
      <p className="mt-2 font-heading text-5xl leading-none tracking-tight tabular-nums">
        {inr(price)}
      </p>
      <p className="mt-2 text-sm text-muted-foreground">
        One unit · {sqmLabel(SQM_PER_UNIT)} · a thousandth of an acre
      </p>
      <dl className="mt-4 grid grid-cols-2 gap-3 border-y border-border py-3 text-sm">
        <div>
          <dt className="text-muted-foreground">Open now</dt>
          <dd className="mt-0.5 tabular-nums">
            {count(open)} of {count(tokens(parcel))}
          </dd>
        </div>
        <div>
          <dt className="text-muted-foreground">You hold</dt>
          <dd className="mt-0.5 tabular-nums">{ready ? count(held) : "—"}</dd>
        </div>
      </dl>
      <form className="mt-4 space-y-4" onSubmit={onSubmit} noValidate>
        <div className="space-y-2">
          <Label htmlFor={`units-${parcel.slug}`}>Units</Label>
          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="icon"
              className="size-11"
              aria-label="Fewer units"
              disabled={units <= 1}
              onClick={() => setUnits((current) => Math.max(1, current - 1))}
            >
              −
            </Button>
            <Input
              id={`units-${parcel.slug}`}
              inputMode="numeric"
              aria-describedby={error ? `buy-error-${parcel.slug}` : undefined}
              aria-invalid={error ? true : undefined}
              className="h-11 text-center text-base tabular-nums"
              value={units === 0 ? "" : String(units)}
              onChange={(event) => {
                const digits = event.target.value.replace(/\D/g, "");
                if (digits === "") {
                  setUnits(0);
                  return;
                }
                setUnits(Number(digits));
              }}
            />
            <Button
              type="button"
              variant="outline"
              size="icon"
              className="size-11"
              aria-label="More units"
              disabled={ready && units >= open}
              onClick={() => setUnits((current) => current + 1)}
            >
              +
            </Button>
          </div>
          <p className="text-sm text-muted-foreground tabular-nums">
            {units > 0 ? `${sqmLabel(area)} · ${inr(total)}` : "Enter a number of units."}
          </p>
        </div>
        <div className="space-y-2">
          <Label htmlFor={`holder-${parcel.slug}`}>Name on the slip</Label>
          <Input
            id={`holder-${parcel.slug}`}
            autoComplete="name"
            maxLength={80}
            placeholder="The name this holding is in"
            className="h-11 text-base"
            value={name}
            aria-invalid={error ? true : undefined}
            onChange={(event) => setName(event.target.value)}
          />
        </div>
        {error ? (
          <p id={`buy-error-${parcel.slug}`} role="alert" className="text-sm text-destructive">
            {error}
          </p>
        ) : null}
        <Button type="submit" className="h-11 w-full">
          {units > 0 ? `Buy ${count(units)} · ${inr(total)}` : "Buy units"}
        </Button>
        <p className="text-xs leading-relaxed text-muted-foreground">
          This sample edition records the purchase on this device and does not take payment. A unit
          is not a sale deed, and it does not change the revenue record.
        </p>
      </form>
    </section>
  );
}
