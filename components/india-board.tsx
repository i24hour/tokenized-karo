import Link from "next/link";

import { landUseMeta, landUses } from "@/lib/land-use";
import { BOARD, northeast, mainland, project, ringPath } from "@/lib/geo";
import { inr } from "@/lib/format";
import { parcels, unitPrice } from "@/lib/parcels";
import { cn } from "@/lib/utils";

const PAD = 1.5;

export function IndiaBoard({
  activeSlug,
  showLegend = true,
  compact = false,
}: {
  activeSlug?: string;
  showLegend?: boolean;
  compact?: boolean;
}) {
  const width = BOARD.width + PAD * 2;
  const height = BOARD.height + PAD * 2;

  return (
    <div className={compact ? "mx-auto max-w-sm" : undefined}>
      <div className="relative" role="group" aria-label="Parcels on a simplified map of India">
        <svg
          viewBox={`${-PAD} ${-PAD} ${width} ${height}`}
          className="h-auto w-full"
          aria-hidden="true"
        >
          <path
            d={ringPath(mainland)}
            className="fill-[color-mix(in_oklch,var(--card),var(--pine)_8%)] stroke-foreground/75"
            strokeWidth={0.28}
            strokeLinejoin="round"
          />
          <path
            d={ringPath(northeast)}
            className="fill-[color-mix(in_oklch,var(--card),var(--pine)_8%)] stroke-foreground/75"
            strokeWidth={0.28}
            strokeLinejoin="round"
          />
        </svg>
        {parcels.map((parcel) => {
          const point = project(parcel.lat, parcel.lon);
          const left = ((point.x + PAD) / width) * 100;
          const top = ((point.y + PAD) / height) * 100;
          const active = parcel.slug === activeSlug;
          return (
            <Link
              key={parcel.slug}
              href={`/directory/${parcel.slug}`}
              aria-current={active ? "true" : undefined}
              aria-label={`${parcel.name}, ${parcel.district}, ${parcel.state}`}
              className={cn(
                "group absolute flex size-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                active && "z-10",
              )}
              style={{ left: `${left}%`, top: `${top}%` }}
            >
              <span
                className={cn(
                  "size-2.5 rounded-full ring-2 ring-background",
                  active && "size-3.5 ring-stamp",
                  activeSlug && !active && "opacity-55",
                )}
                style={{ background: landUseMeta[parcel.use].swatch }}
              />
              <span
                className={cn(
                  "pointer-events-none absolute top-1/2 z-20 hidden w-44 -translate-y-1/2 border border-foreground/15 bg-card p-2 text-left shadow-sm group-hover:block group-focus-visible:block",
                  left > 62 ? "right-full mr-1" : "left-full ml-1",
                )}
              >
                <span className="block font-mono text-[10px] tracking-[0.14em] text-muted-foreground">
                  {parcel.plotNo}
                </span>
                <span className="mt-0.5 block font-heading text-sm leading-tight">
                  {parcel.name}
                </span>
                <span className="mt-1 block text-[11px] text-muted-foreground">
                  {parcel.district} · {inr(unitPrice(parcel))} a unit
                </span>
              </span>
            </Link>
          );
        })}
      </div>
      {showLegend ? (
        <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-1.5">
          {landUses.map((use) => (
            <li key={use} className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
              <span
                className="size-2 rounded-full border border-foreground/20"
                style={{ background: landUseMeta[use].swatch }}
              />
              {landUseMeta[use].label}
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-2 text-xs text-muted-foreground">
          The marked point is this parcel. The others stay on the board so you can move across.
        </p>
      )}
    </div>
  );
}
