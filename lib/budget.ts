import type { BudgetItemT } from "./schema";

export type Range = { min: number; max: number };

/** What one person pays for a line, for a group of `n`. */
export function perPerson(item: BudgetItemT, n: number): Range {
  if (item.basis === "perPerson") return { min: item.min, max: item.max };
  if (item.basis === "perGroup") return { min: item.min / n, max: item.max / n };
  const vehicles = Math.ceil(n / (item.capacity ?? n));
  return { min: (item.min * vehicles) / n, max: (item.max * vehicles) / n };
}

export function total(items: BudgetItemT[], n: number): Range {
  return items.reduce(
    (acc, it) => {
      const r = perPerson(it, n);
      return { min: acc.min + r.min, max: acc.max + r.max };
    },
    { min: 0, max: 0 },
  );
}

/** Round to the nearest `step` rupees; line items to 50, totals to 100. */
export const roundTo = (v: number, step: number) => Math.round(v / step) * step;

const inr = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });

export function formatRange(r: Range, step = 50): string {
  const a = roundTo(r.min, step), b = roundTo(r.max, step);
  return a === b ? `₹${inr.format(a)}` : `₹${inr.format(a)}–${inr.format(b)}`;
}
