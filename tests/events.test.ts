import { describe, expect, it } from "vitest";
import { phaseAt } from "@/components/events/Countdown";
import { allEvents } from "@/lib/events";
import { eventMap } from "@/lib/geo";

describe("event guides", () => {
  const guides = allEvents();

  it("every guide file is valid and its pins sit inside its map", () => {
    expect(guides.length).toBeGreaterThan(0);
    for (const g of guides) {
      const m = eventMap(g.bounds, g.home, g.places);
      for (const p of m.pins) {
        expect(p.x).toBeGreaterThanOrEqual(0);
        expect(p.x).toBeLessThanOrEqual(m.width);
        expect(p.y).toBeGreaterThanOrEqual(0);
        expect(p.y).toBeLessThanOrEqual(m.height);
      }
    }
  });

  it("draws the home state even when it sits wholly inside the frame", () => {
    const g = guides.find((x) => x.slug === "new-year-2027-kerala")!;
    const home = eventMap(g.bounds, g.home, g.places).land.find((s) => s.home);
    expect(home?.d.length ?? 0).toBeGreaterThan(500);
  });

  it("counts down, celebrates on the night, then ends", () => {
    const to = "2027-01-01T00:00:00+05:30";
    const end = "2027-01-01T23:59:59+05:30";
    expect(phaseAt(Date.parse("2026-12-31T23:59:59+05:30"), to, end)).toBe("before");
    expect(phaseAt(Date.parse("2027-01-01T00:00:01+05:30"), to, end)).toBe("night");
    expect(phaseAt(Date.parse("2027-01-02T00:00:00+05:30"), to, end)).toBe("over");
  });
});
