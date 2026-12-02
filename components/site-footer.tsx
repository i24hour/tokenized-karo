import Link from "next/link";

import { PlotMark } from "@/components/plot-mark";

const links = [
  { href: "/directory", label: "Directory" },
  { href: "/how-it-works", label: "How a unit works" },
  { href: "/holdings", label: "Holdings" },
] as const;

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-border">
      <div className="mx-auto max-w-6xl px-4 py-10 md:py-14">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-md">
            <div className="flex items-center gap-2">
              <PlotMark className="size-7 text-primary" />
              <p className="font-heading text-2xl leading-none">Tokenized Karo</p>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              A public directory of land across India. Each parcel is divided into equal digital
              units. This edition is a sample, backed by EF.
            </p>
          </div>
          <nav aria-label="Footer" className="flex flex-col gap-2 text-sm">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="hover:underline">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        <p className="mt-8 max-w-3xl text-sm leading-relaxed text-muted-foreground">
          A unit is a holding on this directory. Buying one in this sample edition writes a slip
          on your device and charges nothing. It does not transfer title, mutate a revenue record,
          or create a right in immovable property. Land records in India stay with the state where
          the land sits. EF backs the directory. That is not a title opinion and not a promise
          about price.
        </p>
        <p className="mt-6 font-mono text-[11px] tracking-[0.14em] text-muted-foreground uppercase">
          Tokenized Karo · Sample edition · December 2026
        </p>
      </div>
    </footer>
  );
}
