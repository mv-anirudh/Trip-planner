import { z } from "zod";

/**
 * Event guides: one night or a short window of things to do (New Year's Eve, a festival week),
 * not a trip with days and a budget. Each file in content/events is one guide; each place is a pin on its map.
 */

const Fact = z.object({ k: z.string(), v: z.string() });

export const EventPlace = z.object({
  /** Stable id, used for the card's anchor (#plan-bekal) and the map pin. */
  id: z.string().regex(/^[a-z0-9-]+$/),
  name: z.string(),
  /** Where, in English and Malayalam: shown under the name and next to the pin. */
  area: z.string(),
  areaMl: z.string(),
  /** Short label beside the pin, e.g. "Fort Kochi". */
  pin: z.string(),
  /** Which side of the pin the label sits on; most Kerala venues are on the coast, so "right" (inland). */
  labelSide: z.enum(["right", "left"]).default("right"),
  lat: z.number(),
  lon: z.number(),
  /** One-line time, e.g. "Dec 31, from 5 PM". */
  when: z.string(),
  /** Badge on the card: "Free", "₹499+", "9 days". */
  badge: z.string(),
  /** Cheapest ticket in rupees; 0 for free, null when the organiser hasn't listed one. Drives the filters. */
  priceFrom: z.number().nullable(),
  /** Filter ids from the guide's `filters`. */
  tags: z.array(z.string()).default([]),
  facts: z.array(Fact),
  note: z.object({ kind: z.enum(["tip", "warning"]), text: z.string() }).optional(),
  /** Booking or info page. Leave it out when the site blocks visitors who arrive from a link (BookMyShow does). */
  link: z.object({ label: z.string(), url: z.url() }).optional(),
  /** Where to book when there's no link, e.g. "Book on BookMyShow: search …". */
  bookHint: z.string().optional(),
});

export const EventGuide = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  status: z.enum(["draft", "published"]),
  /** Newest first in lists. */
  order: z.number(),
  shortSlugs: z.array(z.string()).default([]),
  title: z.string(),
  /** Big poster line, split so the year can be set in colour. */
  titleLines: z.tuple([z.string(), z.string(), z.string()]),
  stamp: z.string(),
  stampMl: z.string(),
  hook: z.string(),
  hookMl: z.string(),
  /** The moment the countdown runs to, with offset (IST). */
  countdownTo: z.iso.datetime({ offset: true }),
  /** After this the guide is shown as over, and drops off the home page. */
  endsAt: z.iso.datetime({ offset: true }),
  /** First day anything on the list happens, for the home banner ("from Dec 23"). */
  startsOn: z.string(),
  checked: z.string(),
  /** Map frame: [[west, south], [east, north]]. */
  bounds: z.tuple([z.tuple([z.number(), z.number()]), z.tuple([z.number(), z.number()])]),
  /** The state drawn as land in the foreground; neighbours are drawn dimmer. */
  home: z.string(),
  filters: z.array(z.object({ id: z.string(), label: z.string() })).default([]),
  places: z.array(EventPlace).min(1),
  pricesNote: z.string(),
  beforeYouGo: z.object({ book: z.array(z.string()), safety: z.array(z.string()), carry: z.array(z.string()) }),
  shareLine: z.string(),
  shareLineMl: z.string(),
  pdf: z.string().regex(/^\/pdf\/[\w.-]+\.pdf$/).optional(),
  disclaimer: z.string(),
});

export type EventGuide = z.infer<typeof EventGuide>;
export type EventPlaceT = z.infer<typeof EventPlace>;
