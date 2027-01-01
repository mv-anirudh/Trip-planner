import { describe, expect, it } from "vitest";
import { daysBetween, rangeLabel, span, todayIn, weekday } from "@/lib/dates";
import { HOLIDAYS, isOff, TOTALS } from "@/lib/holidays";
import { publishedTrips } from "@/lib/trips";

describe("leave calendar", () => {
  it("matches the headline: 4 leaves, 26 days", () => {
    expect(TOTALS).toEqual({ leaves: 4, days: 26 });
  });

  it("asks for leave on exactly the working days of each break", () => {
    for (const b of HOLIDAYS.breaks) {
      expect(span(b.start, b.end).filter((d) => !isOff(d)), b.name).toEqual(b.leave);
      if (b.extra) expect(span(b.start, b.extra.end).filter((d) => !isOff(d)), b.name).toEqual([...b.leave, ...b.extra.leave]);
    }
  });

  it("only suggests published trips that fit in the break", () => {
    const trips = new Map(publishedTrips().map((t) => [t.slug, parseInt(t.tagline, 10)]));
    for (const b of HOLIDAYS.breaks) {
      for (const slug of b.trips) {
        expect(trips.has(slug), slug).toBe(true);
        expect(trips.get(slug), slug).toBeLessThanOrEqual(span(b.start, b.end).length);
      }
    }
  });

  it("works out dates without time zone slips", () => {
    expect(weekday("2027-01-26")).toBe(2);
    expect(daysBetween("2027-01-01", "2027-01-23")).toBe(22);
    expect(rangeLabel("2027-07-31", "2027-08-02")).toBe("Jul 31 – Aug 2");
    expect(todayIn(Date.parse("2027-01-01T20:00:00Z"))).toBe("2027-01-02");
  });
});
