import type { Metadata } from "next";

import { HoldingsBook } from "@/components/holdings-book";

export const metadata: Metadata = {
  title: "Holdings",
  description:
    "Holding slips for digital land units you have bought in this sample edition of Tokenized Karo.",
};

export default function HoldingsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 md:px-6 md:py-14">
      <p className="text-[0.68rem] font-medium tracking-[0.2em] text-muted-foreground uppercase">
        Your slips
      </p>
      <h1 className="mt-2 max-w-3xl font-heading text-[clamp(2.6rem,6vw,4.8rem)] leading-[0.95] tracking-tight">
        Holdings on this device.
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
        A purchase in this edition is stored here, in the browser, under the name you wrote. Release
        a slip and those units are open again.
      </p>
      <div className="mt-8">
        <HoldingsBook />
      </div>
    </div>
  );
}
