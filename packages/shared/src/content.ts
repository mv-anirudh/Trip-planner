/**
 * Zod schemas for trip and place front-matter (SPEC §3). Used by the Astro
 * content collections in apps/web, and later by `content:check` and
 * `content:export`.
 *
 * TBD convention (CLAUDE.md rule 4): a travel fact we don't have yet is `null`
 * in the front-matter (`budget_inr: null`), never a made-up number. Pages
 * render `null` as a visible "TBD" placeholder. A trip can only be
 * `status: published` once it has no TBD left; the schema enforces this.
 */
import { MONTHS, SERIES, START_CITIES } from '@travel/config/constants';
import { z } from 'zod';

export const slugSchema = z
  .string()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'lowercase words joined by hyphens');

/** Whole rupees, per person. */
const inr = z.number().int().nonnegative();

/** YAML turns `2026-12-04` into a Date; keep it as a `YYYY-MM-DD` string. */
export const isoDateSchema = z.preprocess(
  (value) => (value instanceof Date ? value.toISOString().slice(0, 10) : value),
  z.iso.date(),
);

/** Treats an empty string (as in the SPEC example) the same as a missing value. */
const blankToNull = <T extends z.ZodType>(schema: T) =>
  z.preprocess((value) => (value === '' || value === undefined ? null : value), schema.nullable());

/** Public media lives in R2; a build step resolves `r2://` to a public URL. */
const r2Url = z.string().regex(/^r2:\/\/[\w./-]+$/, 'an r2:// path');

const latitude = z.number().min(-90).max(90).nullable();
const longitude = z.number().min(-180).max(180).nullable();

export const seriesSchema = z.enum(SERIES);
export const monthSchema = z.enum(MONTHS);
export const startCitySchema = z.enum(START_CITIES);
export const travelModeSchema = z.enum(['flight', 'train', 'bus']);

export const BUDGET_PARTS = ['travel', 'stay', 'food', 'entry', 'other'] as const;
export type BudgetPart = (typeof BUDGET_PARTS)[number];

export const budgetSplitSchema = z.object({
  travel: inr.nullable(),
  stay: inr.nullable(),
  food: inr.nullable(),
  entry: inr.nullable(),
  other: inr.nullable(),
});

export const stopSchema = z.object({
  /** Proper name as written on signs and maps, usually Latin script. */
  name: z.string().min(1),
  name_ml: z.string().min(1).nullable().default(null),
  lat: latitude.default(null),
  lng: longitude.default(null),
  note_ml: z.string().nullable().default(null),
  note_en: z.string().nullable().default(null),
  cost_inr: inr.nullable().default(null),
});

export const itineraryDaySchema = z.object({
  day: z.number().int().positive(),
  title_ml: z.string().min(1).nullable(),
  title_en: z.string().min(1).nullable(),
  stops: z.array(stopSchema).default([]),
  stay: z.string().min(1).nullable().default(null),
});

export const reachSchema = z.object({
  mode: travelModeSchema,
  route_en: z.string().min(1),
  route_ml: z.string().min(1).nullable().default(null),
  approx_hours: z.number().positive().nullable(),
  approx_cost_inr: inr.nullable(),
});

export const tripStatusSchema = z.enum(['draft', 'published']);

const tripObject = z.object({
  slug: slugSchema,
  /** Not in the SPEC §3 example: added so drafts with TBD facts can live in the repo. */
  status: tripStatusSchema.default('draft'),
  title_ml: z.string().min(1),
  title_en: z.string().min(1),
  series: seriesSchema,
  place: slugSchema,
  days: z.number().int().positive().nullable(),
  /** Estimated cost per person in whole rupees, from the itinerary's own research. */
  budget_inr: inr.nullable(),
  budget_split: budgetSplitSchema,
  start_city: startCitySchema.nullable(),
  /** Empty means TBD. */
  best_months: z.array(monthSchema),
  video: z
    .object({
      youtube_id: blankToNull(z.string().regex(/^[\w-]{11}$/, 'an 11-character YouTube id')),
      instagram_url: blankToNull(z.url()),
    })
    .default({ youtube_id: null, instagram_url: null }),
  cover: blankToNull(r2Url),
  last_checked: isoDateSchema.nullable(),
  /**
   * True only for a trip the owner actually took. Most itineraries are
   * researched, not travelled (owner, 2026-12-04), so it defaults to false and
   * pages show the "we did this trip" badge only when it is true.
   */
  we_did_this: z.boolean().default(false),
  /** Empty means TBD. */
  itinerary: z.array(itineraryDaySchema),
  /** Empty means TBD. */
  reach_from_kerala: z.array(reachSchema),
});

export type Trip = z.output<typeof tripObject>;

/**
 * Lists every travel fact that is still TBD, as dotted paths
 * (`budget_split.food`, `itinerary.2.title_en`). Used to block publishing and,
 * later, by `content:check`. Media (video, cover) is optional and never counts as
 * TBD.
 */
export function tbdFields(trip: Trip): string[] {
  const missing: string[] = [];
  const check = (path: string, value: unknown) => {
    if (value === null || (Array.isArray(value) && value.length === 0)) missing.push(path);
  };

  check('days', trip.days);
  check('budget_inr', trip.budget_inr);
  for (const part of BUDGET_PARTS) check(`budget_split.${part}`, trip.budget_split[part]);
  check('start_city', trip.start_city);
  check('best_months', trip.best_months);
  check('last_checked', trip.last_checked);
  check('itinerary', trip.itinerary);
  trip.itinerary.forEach((day, i) => {
    check(`itinerary.${i}.title_ml`, day.title_ml);
    check(`itinerary.${i}.title_en`, day.title_en);
    check(`itinerary.${i}.stops`, day.stops);
    day.stops.forEach((stop, j) => {
      check(`itinerary.${i}.stops.${j}.lat`, stop.lat);
      check(`itinerary.${i}.stops.${j}.lng`, stop.lng);
    });
  });
  check('reach_from_kerala', trip.reach_from_kerala);
  trip.reach_from_kerala.forEach((reach, i) => {
    check(`reach_from_kerala.${i}.approx_hours`, reach.approx_hours);
    check(`reach_from_kerala.${i}.approx_cost_inr`, reach.approx_cost_inr);
  });
  return missing;
}

export const tripSchema = tripObject.superRefine((trip, ctx) => {
  // Days are numbered 1..n in order.
  trip.itinerary.forEach((day, i) => {
    if (day.day !== i + 1) {
      ctx.addIssue({
        code: 'custom',
        path: ['itinerary', i, 'day'],
        message: `expected day ${i + 1}, got ${day.day}`,
      });
    }
  });

  if (trip.days !== null && trip.itinerary.length > 0 && trip.itinerary.length !== trip.days) {
    ctx.addIssue({
      code: 'custom',
      path: ['itinerary'],
      message: `trip has ${trip.days} days but the itinerary lists ${trip.itinerary.length}`,
    });
  }

  // When every part of the split is known, it must add up to the total.
  const parts = BUDGET_PARTS.map((part) => trip.budget_split[part]);
  if (trip.budget_inr !== null && parts.every((p) => p !== null)) {
    const sum = parts.reduce<number>((total, p) => total + (p ?? 0), 0);
    if (sum !== trip.budget_inr) {
      ctx.addIssue({
        code: 'custom',
        path: ['budget_split'],
        message: `budget split adds up to ₹${sum}, not budget_inr ₹${trip.budget_inr}`,
      });
    }
  }

  if (trip.status === 'published') {
    const missing = tbdFields(trip);
    if (missing.length > 0) {
      ctx.addIssue({
        code: 'custom',
        path: ['status'],
        message: `a published trip can't have TBD facts: ${missing.join(', ')}`,
      });
    }
  }
});

export const placeSchema = z.object({
  slug: slugSchema,
  name_ml: z.string().min(1),
  name_en: z.string().min(1),
  /** English name of the state (India) or country. */
  state_or_country: z.string().min(1),
  /** Not in the SPEC §3 list: added so the Malayalam page doesn't show English (rule 3). */
  state_or_country_ml: z.string().min(1),
  series: seriesSchema,
  lat: latitude,
  lng: longitude,
  /** Empty means TBD. */
  best_months: z.array(monthSchema),
  tags: z.array(slugSchema).default([]),
});

export type Place = z.output<typeof placeSchema>;
export type TripStatus = z.output<typeof tripStatusSchema>;
export type ItineraryDay = z.output<typeof itineraryDaySchema>;
export type Stop = z.output<typeof stopSchema>;
export type Reach = z.output<typeof reachSchema>;
export type BudgetSplit = z.output<typeof budgetSplitSchema>;
