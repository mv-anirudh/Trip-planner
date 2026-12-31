/**
 * The New Year surprise: fireworks on every page on 31 December 2026 and 1 January 2027, Kerala time.
 * Outside those two days nothing shows and its code is never downloaded.
 */
export const NEW_YEAR = {
  year: "2027",
  startsAt: Date.parse("2026-12-31T00:00:00+05:30"),
  midnight: Date.parse("2027-01-01T00:00:00+05:30"),
  endsAt: Date.parse("2027-01-02T00:00:00+05:30"),
};

export type NewYearPhase = "eve" | "day" | null;

export function newYearPhase(now: number): NewYearPhase {
  if (now < NEW_YEAR.startsAt || now >= NEW_YEAR.endsAt) return null;
  return now < NEW_YEAR.midnight ? "eve" : "day";
}

/** Whole seconds until midnight, counting the one in progress, so the last number shown is 1. */
export const secondsLeft = (now: number) => Math.max(0, Math.ceil((NEW_YEAR.midnight - now) / 1000));
