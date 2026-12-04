import { describe, expect, it } from "vitest";
import { total } from "@/lib/budget";
import { allTrips } from "@/lib/trips";
import { dayWord } from "@/lib/words";

describe("trip files", () => {
  const trips = allTrips();

  it("all parse against the schema", () => {
    expect(trips.length).toBeGreaterThan(0);
  });

  it("have unique slugs and short links", () => {
    const all = trips.flatMap((t) => [t.slug, ...t.shortSlugs]);
    expect(new Set(all).size).toBe(all.length);
  });

  it("show a budget chip that matches the calculator's default total", () => {
    for (const t of trips) {
      if (t.budget.status !== "ready") continue;
      const chip = t.chips.find((c) => c.icon === "budget");
      if (!chip) continue;
      const r = total(t.budget.items, t.budget.groupDefault);
      const fmt = (n: number) => (Math.round(n / 100) * 100).toLocaleString("en-IN");
      expect(chip.text).toContain(`${fmt(r.min)}–${fmt(r.max)}`);
    }
  });

  it("spell day numbers like the reels", () => {
    expect(dayWord(1)).toBe("ONE");
    expect(dayWord("12–13")).toBe("TWELVE–THIRTEEN");
  });
});
