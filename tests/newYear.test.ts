import { describe, expect, it } from "vitest";
import { newYearPhase, secondsLeft } from "@/lib/newYear";

const at = (s: string) => Date.parse(`${s}+05:30`);

describe("New Year surprise", () => {
  it("runs only on 31 December and 1 January, Kerala time", () => {
    expect(newYearPhase(at("2026-12-30T23:59:59"))).toBeNull();
    expect(newYearPhase(at("2026-12-31T00:00:00"))).toBe("eve");
    expect(newYearPhase(at("2026-12-31T23:59:59"))).toBe("eve");
    expect(newYearPhase(at("2027-01-01T00:00:00"))).toBe("day");
    expect(newYearPhase(at("2027-01-01T23:59:59"))).toBe("day");
    expect(newYearPhase(at("2027-01-02T00:00:00"))).toBeNull();
  });
  it("counts 10 down to 1, then 0 at midnight", () => {
    expect(secondsLeft(at("2026-12-31T23:59:50"))).toBe(10);
    expect(secondsLeft(at("2026-12-31T23:59:59.500"))).toBe(1);
    expect(secondsLeft(at("2027-01-01T00:00:00"))).toBe(0);
  });
});
