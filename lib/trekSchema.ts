import { z } from "zod";

/**
 * Trek guides: one file in content/treks per trek. Every trek has the short card facts and a pin;
 * a trek with `guide` gets the full day-by-day page (Agasthyarkoodam), the rest get a short page
 * with tips. A trek that already has a full trip page sets `tripSlug` and its card links there.
 */

const Fact = z.object({ k: z.string(), v: z.string() });
const Source = z.object({ label: z.string(), url: z.url() });

/** How sure we are of a fee or rule: an official or news source, a blog/operator report, our own estimate, or nothing current found. */
export const Certainty = z.enum(["verified", "reported", "estimate", "unknown"]);

const Guide = z.object({
  /** Yellow tag above the name. */
  badge: z.string().default("Full plan"),
  /** Red box at the top of the page: what isn't announced yet. */
  notice: z.string(),
  bookSteps: z.array(z.object({ when: z.string(), text: z.string() })).min(1),
  bookNote: z.string(),
  /** "Day 0", for treks that start too early to travel on the same morning. */
  dayBefore: z.object({ title: z.string(), points: z.array(z.string()) }).optional(),
  /** Places to sleep, when there is a choice. */
  stays: z.object({ options: z.array(z.object({ name: z.string(), where: z.string(), rate: z.string() })).min(1), note: z.string() }).optional(),
  /** The route map: a small frame of Kerala and its neighbour, trail drawn through the stops. */
  route: z.object({
    bounds: z.tuple([z.tuple([z.number(), z.number()]), z.tuple([z.number(), z.number()])]),
    stops: z.array(z.object({ name: z.string(), note: z.string(), lat: z.number(), lon: z.number(), labelSide: z.enum(["right", "left"]).default("right") })).min(2),
    /** Faint state names on the map. */
    marks: z.array(z.object({ text: z.string(), lat: z.number(), lon: z.number() })).default([]),
    note: z.string(),
  }),
  days: z.array(
    z.object({
      day: z.number(),
      title: z.string(),
      points: z.array(z.string()),
      note: z.string().optional(),
      night: z.string().optional(),
      /** Height of the walker on the climb drawing, 0 (road head) to 1 (summit); a picture, not an altitude. */
      climb: z.number().min(0).max(1),
    }),
  ),
  documents: z.array(z.string()),
  documentsNote: z.string(),
  reach: z.array(z.object({ title: z.string(), icon: z.enum(["car", "bus", "transport"]).optional(), points: z.array(z.string()) })),
  costs: z.array(z.object({ item: z.string(), what: z.string(), amount: z.string(), status: Certainty })),
  costsNote: z.string(),
  notAllowed: z.array(z.string()),
  packing: z.array(z.string()),
  packingNote: z.string(),
  /** Week-by-week preparation; leave out to hide the section. */
  training: z.object({ weeks: z.array(Fact).min(1), note: z.string() }).optional(),
  safety: z.array(z.string()),
  contacts: z.array(Fact),
  todo: z.string(),
  pdf: z.string().regex(/^\/pdf\/[\w.-]+\.pdf$/).optional(),
});

export const Trek = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  status: z.enum(["draft", "published"]),
  /** Higher first in the list. */
  order: z.number(),
  shortSlugs: z.array(z.string()).default([]),
  name: z.string(),
  nameMl: z.string(),
  /** "Thiruvananthapuram, Kerala" */
  region: z.string(),
  /** Shown beside the pin on the Kerala map; leave out for treks outside the map. */
  pin: z.string().optional(),
  labelSide: z.enum(["right", "left"]).default("right"),
  lat: z.number(),
  lon: z.number(),
  heightM: z.number(),
  /** "3 days, 2 nights" or "Half day" */
  length: z.string(),
  distance: z.string(),
  level: z.enum(["easy", "moderate", "hard"]),
  season: z.string(),
  /** "Jan – Feb", for small cards. */
  seasonShort: z.string().optional(),
  /** The fee line on the card, and how sure we are of it. */
  fee: z.object({ text: z.string(), status: Certainty }),
  booking: z.string(),
  hook: z.string(),
  hookMl: z.string(),
  checked: z.string(),
  facts: z.array(Fact),
  tips: z.array(z.object({ kind: z.enum(["tip", "warning"]), text: z.string() })).default([]),
  sources: z.array(Source).default([]),
  tripSlug: z.string().optional(),
  guide: Guide.optional(),
  disclaimer: z.string(),
});

export type Trek = z.infer<typeof Trek>;
export type TrekGuide = z.infer<typeof Guide>;
export type CertaintyT = z.infer<typeof Certainty>;
