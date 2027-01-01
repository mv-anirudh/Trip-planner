import { z } from "zod";
import raw from "@/content/holidays/2027.json";
import { span, weekday } from "./dates";

const Day = z.iso.date();

/** One long weekend. `bonus` ones need no leave and aren't counted in the headline total. */
const Break = z.object({
  start: Day,
  end: Day,
  name: z.string(),
  nameMl: z.string(),
  /** Working days to take off. */
  leave: z.array(Day),
  bonus: z.boolean().default(false),
  /** Take these too and the break runs on to `end`. */
  extra: z.object({ end: Day, leave: z.array(Day).min(1) }).optional(),
  note: z.string().optional(),
  /** Trip slugs that fit in the days and suit the season. */
  trips: z.array(z.string()),
});

const HolidayYear = z.object({
  year: z.number(),
  order: z.string(),
  pdf: z.string().regex(/^\/pdf\/[\w.-]+\.pdf$/),
  /** `moon`: the date follows the moon sighting and can move. */
  holidays: z.array(z.object({ date: Day, name: z.string(), nameMl: z.string(), moon: z.boolean().default(false) })),
  breaks: z.array(Break),
});

export type LongBreak = z.infer<typeof Break>;

export const HOLIDAYS = HolidayYear.parse(raw);

const byDate = new Map(HOLIDAYS.holidays.map((h) => [h.date, h]));
export const holidayOn = (iso: string) => byDate.get(iso);

/** A day nobody has to ask for: Saturday, Sunday or a public holiday. */
export const isOff = (iso: string) => byDate.has(iso) || [0, 6].includes(weekday(iso));

export type Mark = "trip" | "leave" | "extra" | "bonus";

const marks = new Map<string, Mark>();
for (const b of HOLIDAYS.breaks) {
  for (const d of span(b.start, b.extra?.end ?? b.end)) marks.set(d, b.bonus ? "bonus" : "trip");
  for (const d of b.leave) marks.set(d, "leave");
  for (const d of b.extra?.leave ?? []) marks.set(d, "extra");
}
export const markOn = (iso: string) => marks.get(iso);

const main = HOLIDAYS.breaks.filter((b) => !b.bonus);
/** The headline: this many leaves give this many days of travel. */
export const TOTALS = {
  leaves: main.reduce((n, b) => n + b.leave.length, 0),
  days: main.reduce((n, b) => n + span(b.start, b.end).length, 0),
};
