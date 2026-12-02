"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MenuIcon } from "lucide-react";
import { useState } from "react";

import { EfSeal } from "@/components/ef-seal";
import { PlotMark } from "@/components/plot-mark";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useHoldings } from "@/hooks/use-holdings";
import { count } from "@/lib/format";
import { cn } from "@/lib/utils";

const links = [
  { href: "/directory", label: "Directory" },
  { href: "/how-it-works", label: "How a unit works" },
  { href: "/holdings", label: "Holdings" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { holdings, ready } = useHoldings();
  const heldUnits = holdings.reduce((sum, holding) => sum + holding.units, 0);

  return (
    <div className="sticky top-0 z-40">
      <div className="bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-1.5 text-[0.68rem] tracking-[0.16em] uppercase">
          <p>Sample edition · December 2026</p>
          <p>Backed by EF</p>
        </div>
      </div>
      <header className="border-b border-border bg-background/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3">
          <Link href="/" className="flex min-w-0 items-center gap-2.5" aria-label="Tokenized Karo, home">
            <PlotMark className="size-8 shrink-0 text-primary" />
            <span className="min-w-0">
              <span className="block font-heading text-[1.35rem] leading-none tracking-tight">
                Tokenized Karo
              </span>
              <span lang="hi" className="mt-1 block font-devanagari text-[0.95rem] leading-none text-muted-foreground">
                टोकनाइज़्ड करो
              </span>
            </span>
          </Link>
          <nav className="ml-auto hidden items-center gap-6 md:flex" aria-label="Primary">
            {links.map((link) => {
              const current = pathname === link.href || pathname.startsWith(`${link.href}/`);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={current ? "page" : undefined}
                  className={cn(
                    "text-sm",
                    current
                      ? "underline decoration-brass decoration-2 underline-offset-[6px]"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {link.label}
                  {link.href === "/holdings" && ready && heldUnits > 0 ? (
                    <span className="ml-1.5 tabular-nums text-primary">{count(heldUnits)}</span>
                  ) : null}
                </Link>
              );
            })}
          </nav>
          <EfSeal className="ml-2 hidden size-12 md:grid" />
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              render={<Button variant="outline" size="icon" className="ml-auto size-11 md:hidden" />}
              aria-label="Open menu"
            >
              <MenuIcon />
            </SheetTrigger>
            <SheetContent side="right" className="w-full sm:max-w-sm">
              <SheetHeader>
                <SheetTitle className="font-heading text-2xl">Tokenized Karo</SheetTitle>
                <SheetDescription>A digital directory of India&apos;s land. Backed by EF.</SheetDescription>
              </SheetHeader>
              <nav className="flex flex-col px-4" aria-label="Mobile">
                {links.map((link) => {
                  const current = pathname === link.href || pathname.startsWith(`${link.href}/`);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      aria-current={current ? "page" : undefined}
                      onClick={() => setOpen(false)}
                      className="border-b border-border py-3 font-heading text-2xl"
                    >
                      {link.label}
                      {link.href === "/holdings" && ready && heldUnits > 0
                        ? ` · ${count(heldUnits)}`
                        : ""}
                    </Link>
                  );
                })}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </header>
    </div>
  );
}
