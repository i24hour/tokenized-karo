const rupee = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

const number = new Intl.NumberFormat("en-IN");

const longDateFormat = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Asia/Kolkata",
});

const dateTimeFormat = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "short",
  year: "numeric",
  hour: "numeric",
  minute: "2-digit",
  timeZone: "Asia/Kolkata",
  hourCycle: "h12",
});

export function inr(value: number): string {
  return rupee.format(value);
}

export function inrCompact(value: number): string {
  const crore = 1_00_00_000;
  const lakh = 1_00_000;
  if (value >= crore) {
    return `₹${trim(value / crore)} Cr`;
  }
  if (value >= lakh) {
    return `₹${trim(value / lakh)} L`;
  }
  return inr(value);
}

export function count(value: number): string {
  return number.format(value);
}

export function acresLabel(value: number): string {
  const formatted = new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: 2,
  }).format(value);
  return `${formatted} ${value === 1 ? "acre" : "acres"}`;
}

export function sqmLabel(value: number): string {
  const formatted = new Intl.NumberFormat("en-IN", {
    minimumFractionDigits: value < 100 ? 2 : 0,
    maximumFractionDigits: value < 100 ? 2 : 0,
  }).format(value);
  return `${formatted} m²`;
}

export function longDate(isoDate: string): string {
  return longDateFormat.format(new Date(`${isoDate}T00:00:00+05:30`));
}

export function longDateTime(iso: string): string {
  return dateTimeFormat.format(new Date(iso));
}

function trim(value: number): string {
  return new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: 2,
  }).format(value);
}
