import { describe, expect, it } from "vitest";
import { flightMap, routePreview } from "@/lib/geo";
import { allTrips } from "@/lib/trips";

const andaman = allTrips().find((t) => t.slug === "andaman-by-ship")!;

describe("trip maps", () => {
  it("draws a state that sits wholly inside the frame", () => {
    const kerala = routePreview(andaman).states.find((s) => s.name === "Kerala");
    expect(kerala?.d.length ?? 0).toBeGreaterThan(300);
  });

  it("labels Gavi on its own map", () => {
    const gavi = allTrips().find((t) => t.slug === "gavi-by-bus-or-car")!;
    expect(routePreview(gavi).pins.find((p) => p.name === "Gavi")?.label).toBeTruthy();
  });

  it("connects every Kerala airport and hub, with all pins on the flight map", () => {
    for (const t of allTrips()) {
      if (!t.flights) continue;
      const m = flightMap(t.flights);
      expect(m.origins).toHaveLength(t.flights.origins.length);
      for (const p of [m.to, ...m.hubs, ...m.origins]) {
        expect(p.x).toBeGreaterThan(0);
        expect(p.x).toBeLessThan(m.width);
        expect(p.y).toBeGreaterThan(0);
        expect(p.y).toBeLessThan(m.height);
      }
    }
  });
});
