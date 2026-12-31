import type { BudgetItemT } from "./schema";

export type Range = { min: number; max: number };

/** What one person pays for a line, for a group of `n`. */
export function perPerson(item: BudgetItemT, n: number): Range {
  if (item.basis === "perPerson") return { min: item.min, max: item.max };
  if (item.basis === "perGroup") return { min: item.min / n, max: item.max / n };
  const vehicles = vehiclesFor(item, n);
  return { min: (item.min * vehicles) / n, max: (item.max * vehicles) / n };
}

/** How many jeeps or cars a group of `n` needs for a per-vehicle line. */
export function vehiclesFor(item: BudgetItemT, n: number) {
  return Math.ceil(n / (item.capacity ?? n));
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
export const rupees = (v: number) => inr.format(v);

export function formatRange(r: Range, step = 50): string {
  // a small cost such as a ₹20 bus would round away to ₹0, so it goes to the nearest 10 instead
  if (r.min > 0 && r.min < step / 2) step = 10;
  const a = roundTo(r.min, step), b = roundTo(r.max, step);
  return a === b ? `₹${inr.format(a)}` : `₹${inr.format(a)}–${inr.format(b)}`;
}

/** Stable id for a line, used in shared links (?skip=tea-factory-entry). */
export const itemId = (label: string) =>
  label
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** Budget choices as they travel in the page URL, so a shared link opens the same plan. */
export type Plan = { group: number; stay: "budget" | "mid"; skip: string[] };

export function readPlan(search: string, defaults: { group: number }): Plan {
  const q = new URLSearchParams(search);
  const g = Number(q.get("people"));
  return {
    group: Number.isInteger(g) && g >= 1 ? g : defaults.group,
    stay: q.get("stay") === "mid" ? "mid" : "budget",
    skip: (q.get("skip") ?? "").split(",").filter(Boolean),
  };
}

export function writePlan(search: string, plan: Plan, defaults: { group: number }): string {
  const q = new URLSearchParams(search);
  for (const k of ["people", "stay", "skip"]) q.delete(k);
  if (plan.group !== defaults.group) q.set("people", String(plan.group));
  if (plan.stay === "mid") q.set("stay", "mid");
  if (plan.skip.length) q.set("skip", plan.skip.join(","));
  const s = q.toString();
  return s ? `?${s}` : "";
}
