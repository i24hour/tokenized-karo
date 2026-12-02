export const HOLDINGS_KEY = "tokenized-karo.holdings.v1";
export const HOLDINGS_EVENT = "tokenized-karo-holdings";

export type Holding = {
  id: string;
  slug: string;
  parcelName: string;
  plotNo: string;
  place: string;
  units: number;
  unitPriceInr: number;
  holderName: string;
  reservedAt: string;
};

export type HoldingsSnapshot = {
  holdings: Holding[];
  unreadable: boolean;
};

export function readHoldings(): HoldingsSnapshot {
  if (typeof window === "undefined") {
    return { holdings: [], unreadable: false };
  }
  try {
    const raw = window.localStorage.getItem(HOLDINGS_KEY);
    if (!raw) return { holdings: [], unreadable: false };
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return { holdings: [], unreadable: true };
    return { holdings: parsed.filter(isHolding), unreadable: false };
  } catch {
    return { holdings: [], unreadable: true };
  }
}

export function unitsHeld(holdings: readonly Holding[], slug: string): number {
  return holdings.reduce((sum, holding) => {
    return holding.slug === slug ? sum + holding.units : sum;
  }, 0);
}

export function openUnits(
  parcel: { slug: string; available: number },
  holdings: readonly Holding[],
  ready: boolean,
): number {
  if (!ready) return parcel.available;
  return Math.max(0, parcel.available - unitsHeld(holdings, parcel.slug));
}

export function writeHoldings(holdings: readonly Holding[]): { ok: true } | { ok: false } {
  try {
    window.localStorage.setItem(HOLDINGS_KEY, JSON.stringify(holdings));
    window.dispatchEvent(new Event(HOLDINGS_EVENT));
    return { ok: true };
  } catch {
    return { ok: false };
  }
}

export function subscribeHoldings(onChange: () => void): () => void {
  const notify = () => onChange();
  window.addEventListener(HOLDINGS_EVENT, notify);
  window.addEventListener("storage", notify);
  return () => {
    window.removeEventListener(HOLDINGS_EVENT, notify);
    window.removeEventListener("storage", notify);
  };
}

export function createSlipId(): string {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = new Uint8Array(6);
  crypto.getRandomValues(bytes);
  let body = "";
  for (const byte of bytes) {
    body += alphabet[byte % alphabet.length];
  }
  return `TK-${body}`;
}

function isHolding(value: unknown): value is Holding {
  if (!value || typeof value !== "object") return false;
  const record = value as Record<string, unknown>;
  return (
    typeof record.id === "string" &&
    typeof record.slug === "string" &&
    typeof record.parcelName === "string" &&
    typeof record.plotNo === "string" &&
    typeof record.place === "string" &&
    typeof record.units === "number" &&
    Number.isInteger(record.units) &&
    record.units > 0 &&
    typeof record.unitPriceInr === "number" &&
    typeof record.holderName === "string" &&
    typeof record.reservedAt === "string"
  );
}
