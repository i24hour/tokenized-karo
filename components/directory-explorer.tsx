"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";

import { ParcelCard } from "@/components/parcel-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useHoldings } from "@/hooks/use-holdings";
import { count } from "@/lib/format";
import { openUnits } from "@/lib/holdings";
import { isLandUse, landUseMeta, landUses, type LandUse } from "@/lib/land-use";
import { listStates, parcels, unitPrice, type Parcel } from "@/lib/parcels";
import { cn } from "@/lib/utils";

const sortOptions = [
  { id: "listed", label: "Listed order" },
  { id: "price-asc", label: "Unit price, low to high" },
  { id: "price-desc", label: "Unit price, high to low" },
  { id: "area-desc", label: "Largest area" },
  { id: "open-desc", label: "Most units open" },
] as const;

type SortId = (typeof sortOptions)[number]["id"];

function isSort(value: string | null): value is SortId {
  return sortOptions.some((option) => option.id === value);
}

export function DirectoryExplorer() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const { holdings, ready } = useHoldings();
  const states = listStates();

  const query = searchParams.get("q") ?? "";
  const rawState = searchParams.get("state");
  const rawUse = searchParams.get("use");
  const rawSort = searchParams.get("sort");
  const stateFilter = states.some((state) => state.code === rawState) ? rawState : null;
  const useFilter: LandUse | null = isLandUse(rawUse) ? rawUse : null;
  const sort: SortId = isSort(rawSort) ? rawSort : "listed";

  function setParam(key: string, value: string | null) {
    const next = new URLSearchParams(searchParams.toString());
    if (value === null || value === "") next.delete(key);
    else next.set(key, value);
    const serialized = next.toString();
    router.replace(serialized ? `/directory?${serialized}` : "/directory", { scroll: false });
  }

  function clearFilters() {
    router.replace("/directory", { scroll: false });
    setFiltersOpen(false);
  }

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const filtered = parcels.filter((parcel) => {
      if (stateFilter && parcel.stateCode !== stateFilter) return false;
      if (useFilter && parcel.use !== useFilter) return false;
      if (!needle) return true;
      const haystack = [
        parcel.name,
        parcel.district,
        parcel.state,
        parcel.locality,
        parcel.plotNo,
        landUseMeta[parcel.use].label,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(needle);
    });
    return [...filtered].sort((a, b) => compareParcels(sort, a, b, holdings, ready));
  }, [holdings, query, ready, sort, stateFilter, useFilter]);

  const filterCount = Number(Boolean(stateFilter)) + Number(Boolean(useFilter));
  const stateName = states.find((state) => state.code === stateFilter)?.name;

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <Input
          value={query}
          onChange={(event) => setParam("q", event.target.value)}
          placeholder="District, parcel, use, or directory number"
          aria-label="Search the directory"
          className="h-11 flex-1 bg-card text-base"
        />
        <div className="flex gap-2">
          <label className="sr-only" htmlFor="directory-sort">
            Sort parcels
          </label>
          <select
            id="directory-sort"
            value={sort}
            onChange={(event) => {
              const value = event.target.value;
              setParam("sort", value === "listed" ? null : value);
            }}
            className="h-11 flex-1 border border-input bg-card px-3 text-sm sm:w-56"
          >
            {sortOptions.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </select>
          <Button
            type="button"
            variant="outline"
            className="h-11 bg-card lg:hidden"
            onClick={() => setFiltersOpen(true)}
          >
            Filters{filterCount > 0 ? ` · ${filterCount}` : ""}
          </Button>
        </div>
      </div>

      {stateFilter || useFilter || query ? (
        <div className="mt-3 flex flex-wrap items-center gap-2">
          {query ? (
            <FilterChip label={`“${query.trim() || query}”`} onClear={() => setParam("q", null)} />
          ) : null}
          {stateName ? (
            <FilterChip label={stateName} onClear={() => setParam("state", null)} />
          ) : null}
          {useFilter ? (
            <FilterChip
              label={landUseMeta[useFilter].label}
              onClear={() => setParam("use", null)}
            />
          ) : null}
          <button type="button" onClick={clearFilters} className="text-sm underline underline-offset-4">
            Clear all
          </button>
        </div>
      ) : null}

      <div className="mt-8 grid gap-8 lg:grid-cols-[220px_minmax(0,1fr)]">
        <aside className="hidden lg:block">
          <div className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto">
          <FilterLists
            states={states}
            stateFilter={stateFilter}
            useFilter={useFilter}
            onState={(code) => setParam("state", stateFilter === code ? null : code)}
            onUse={(use) => setParam("use", useFilter === use ? null : use)}
            onClear={clearFilters}
            showClear={Boolean(stateFilter || useFilter)}
          />
          </div>
        </aside>
        <div>
          <p className="mb-4 text-sm text-muted-foreground" aria-live="polite">
            <span className="font-heading text-3xl text-foreground tabular-nums">
              {count(results.length)}
            </span>{" "}
            {resultPhrase(results.length, Boolean(query || stateFilter || useFilter))}
          </p>
          {results.length === 0 ? (
            <div className="border border-dashed border-foreground/25 px-6 py-16 text-center">
              <h2 className="font-heading text-4xl tracking-tight">Nothing matches.</h2>
              <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
                No parcel in this edition fits that search. Clear it and the full directory comes
                back.
              </p>
              <Button type="button" className="mt-6 h-11" onClick={clearFilters}>
                Clear the search
              </Button>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {results.map((parcel) => (
                <ParcelCard key={parcel.slug} parcel={parcel} />
              ))}
            </div>
          )}
        </div>
      </div>

      <Sheet open={filtersOpen} onOpenChange={setFiltersOpen}>
        <SheetContent side="right" className="w-full overflow-y-auto sm:max-w-sm">
          <SheetHeader>
            <SheetTitle className="font-heading text-2xl">Filters</SheetTitle>
            <SheetDescription>Narrow the directory by state or by how the land is used.</SheetDescription>
          </SheetHeader>
          <div className="px-4 pb-6">
            <FilterLists
              states={states}
              stateFilter={stateFilter}
              useFilter={useFilter}
              onState={(code) => {
                setParam("state", stateFilter === code ? null : code);
                setFiltersOpen(false);
              }}
              onUse={(use) => {
                setParam("use", useFilter === use ? null : use);
                setFiltersOpen(false);
              }}
              onClear={clearFilters}
              showClear={Boolean(stateFilter || useFilter)}
            />
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}

function FilterChip({ label, onClear }: { label: string; onClear: () => void }) {
  return (
    <button
      type="button"
      onClick={onClear}
      className="border border-border bg-card px-2 py-1 text-sm hover:border-foreground/30"
    >
      {label}
      <span className="sr-only">, remove filter</span>
      <span aria-hidden="true"> ×</span>
    </button>
  );
}

function FilterLists({
  states,
  stateFilter,
  useFilter,
  onState,
  onUse,
  onClear,
  showClear,
}: {
  states: ReturnType<typeof listStates>;
  stateFilter: string | null;
  useFilter: LandUse | null;
  onState: (code: string) => void;
  onUse: (use: LandUse) => void;
  onClear: () => void;
  showClear: boolean;
}) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-[0.68rem] font-medium tracking-[0.18em] text-muted-foreground uppercase">
          State
        </h2>
        <ul className="mt-2">
          {states.map((state) => {
            const active = state.code === stateFilter;
            return (
              <li key={state.code}>
                <button
                  type="button"
                  aria-pressed={active}
                  onClick={() => onState(state.code)}
                  className={cn(
                    "flex w-full items-baseline justify-between gap-3 px-2 py-1.5 text-left text-sm",
                    active ? "bg-primary text-primary-foreground" : "hover:bg-muted",
                  )}
                >
                  <span>{state.name}</span>
                  <span className="font-mono text-[11px] tabular-nums">{state.count}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
      <div>
        <h2 className="text-[0.68rem] font-medium tracking-[0.18em] text-muted-foreground uppercase">
          Use
        </h2>
        <ul className="mt-2 flex flex-col gap-1">
          {landUses.map((use) => {
            const active = use === useFilter;
            const meta = landUseMeta[use];
            return (
              <li key={use}>
                <button
                  type="button"
                  aria-pressed={active}
                  onClick={() => onUse(use)}
                  className={cn(
                    "flex w-full items-center gap-2 px-2 py-1.5 text-left text-sm",
                    active ? "bg-primary text-primary-foreground" : "hover:bg-muted",
                  )}
                >
                  <span
                    className="size-2 shrink-0 rounded-full border border-foreground/20"
                    style={{ background: active ? "var(--primary-foreground)" : meta.swatch }}
                  />
                  {meta.label}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
      {showClear ? (
        <button type="button" onClick={onClear} className="text-sm underline underline-offset-4">
          Clear filters
        </button>
      ) : null}
    </div>
  );
}

function resultPhrase(length: number, filtered: boolean): string {
  if (!filtered) {
    return length === 1 ? "parcel in this edition" : "parcels in this edition";
  }
  return length === 1 ? "parcel matches" : "parcels match";
}

function compareParcels(
  sort: SortId,
  a: Parcel,
  b: Parcel,
  holdings: Parameters<typeof openUnits>[1],
  ready: boolean,
): number {
  switch (sort) {
    case "listed":
      return 0;
    case "price-asc":
      return unitPrice(a) - unitPrice(b);
    case "price-desc":
      return unitPrice(b) - unitPrice(a);
    case "area-desc":
      return b.acres - a.acres;
    case "open-desc":
      return openUnits(b, holdings, ready) - openUnits(a, holdings, ready);
    default: {
      const exhaustive: never = sort;
      return exhaustive;
    }
  }
}
