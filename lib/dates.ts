/** Plain calendar dates as "2027-01-26" strings, worked out in UTC so no time zone can shift a day. */
const DAY = 86_400_000;
const utc = (iso: string) => Date.parse(`${iso}T00:00:00Z`);

export const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
export const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export const weekday = (iso: string) => new Date(utc(iso)).getUTCDay();
export const dayOf = (iso: string) => Number(iso.slice(8));
export const monthOf = (iso: string) => Number(iso.slice(5, 7)) - 1;
export const monthShort = (iso: string) => MONTHS[monthOf(iso)].slice(0, 3);
/** Days from a to b: 0 on the same day. */
export const daysBetween = (a: string, b: string) => Math.round((utc(b) - utc(a)) / DAY);

/** Every date from start to end, both included. */
export function span(start: string, end: string): string[] {
  return Array.from({ length: daysBetween(start, end) + 1 }, (_, i) => new Date(utc(start) + i * DAY).toISOString().slice(0, 10));
}

/** "Jan 23 – 26", or "Jul 31 – Aug 2" across months. */
export function rangeLabel(start: string, end: string) {
  const to = monthOf(start) === monthOf(end) ? dayOf(end) : `${monthShort(end)} ${dayOf(end)}`;
  return `${monthShort(start)} ${dayOf(start)} – ${to}`;
}

/** Today in Kerala. */
export const todayIn = (now: number) => new Date(now + 5.5 * 3_600_000).toISOString().slice(0, 10);
