import { z } from "zod";

/** Content model for one trip file in content/trips/<slug>.json. */

const hex = z.string().regex(/^#[0-9a-fA-F]{6}$/, "use a #rrggbb colour");
const slug = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "lowercase words joined by hyphens");

export const Place = z.object({ name: z.string(), nameMl: z.string() });

export const Stop = Place.extend({
  lat: z.number().min(-90).max(90),
  lon: z.number().min(-180).max(180),
});

const LineFeature = z.object({
  type: z.literal("Feature"),
  properties: z.object({
    /** "closed" draws a greyed, crossed-out road (e.g. a pass that shuts in winter). */
    mode: z.enum(["car", "jeep", "walk", "train", "toytrain", "bus", "boat", "flight", "closed"]),
    /** Short note for a closed road, e.g. "Closed in winter". */
    note: z.string().optional(),
    approx: z.boolean().default(false),
  }),
  geometry: z.object({
    type: z.literal("LineString"),
    coordinates: z.array(z.tuple([z.number(), z.number()])).min(2),
  }),
});

export const Chip = z.object({
  icon: z.enum(["season", "days", "budget", "difficulty", "cold", "altitude", "transport", "flight"]),
  text: z.string(),
});

export const Fact = z.object({
  icon: z.enum(["route", "season", "trick", "transport", "border", "altitude", "cold", "flight"]),
  label: z.string(),
  value: z.string(),
  /** Shown as the yellow "trick" row. */
  highlight: z.boolean().default(false),
  /** Set only when this one fact was re-checked after the page's main check date. */
  checked: z.string().optional(),
});

export const Step = z.object({
  /** Free text such as "4:00 AM" or "4:00–4:30 AM"; leave out when there is no set time. */
  time: z.string().optional(),
  text: z.string(),
});

/** A card inside a day: a short explainer with bullet points. */
export const DayCard = z.object({
  title: z.string(),
  points: z.array(z.string()).min(1),
  /** Set only when this card was checked after the page's main check date. */
  checked: z.string().optional(),
});

export const DayNote = z.object({
  text: z.string(),
  checked: z.string().optional(),
});

export const Day = z.object({
  /** Day number, a range such as "12–13", or a word such as "Buffer" for a spare day. */
  day: z.union([z.number().int().positive(), z.string()]),
  title: z.string(),
  /** Shown above the steps, for something to know before the day starts. */
  note: DayNote.optional(),
  steps: z.array(Step).min(1),
  cards: z.array(DayCard).default([]),
  tips: z.array(z.string()).default([]),
  warnings: z.array(z.string()).default([]),
  night: Place.nullable().default(null),
});

export const BudgetItem = z.object({
  label: z.string(),
  detail: z.string().optional(),
  /**
   * perPerson: each person pays min–max.
   * perGroup: one cost shared by the whole group (fuel for one car).
   * perVehicle: cost per vehicle that seats `capacity` people (a jeep that takes 6).
   */
  basis: z.enum(["perPerson", "perGroup", "perVehicle"]),
  capacity: z.number().int().positive().optional(),
  /** What a perVehicle line counts: a jeep or car, or a room shared by `capacity` people. */
  unit: z.enum(["vehicle", "room"]).optional(),
  min: z.number().nonnegative(),
  max: z.number().nonnegative(),
  /** No proper source was found (only blogs, operators or a guess): the line is tagged "Rough estimate". */
  estimate: z.boolean().optional(),
  /** Set only when this one line was re-checked after the budget's main check date. */
  checked: z.string().optional(),
});

export const Budget = z.object({
  /** "todo" shows a "budget coming soon" card instead of the calculator. */
  status: z.enum(["ready", "todo"]),
  /** The line items cover only part of the trip (no train, stay or food). The home page then shows no total. */
  partial: z.boolean().default(false),
  groupDefault: z.number().int().positive().default(4),
  groupOptions: z.array(z.number().int().positive()).default([2, 4, 6]),
  /** Describes who the line items are for, e.g. "4 people in one car, budget homestays". */
  basisNote: z.string().optional(),
  items: z.array(BudgetItem).default([]),
  /** Mid-range total per person until line items exist. */
  midRange: z.object({ min: z.number(), max: z.number(), note: z.string().optional() }).nullable().default(null),
  notes: z.array(z.string()).default([]),
  lastChecked: z.string().nullable(),
});

/** An airport on the flight map. */
const Airport = z.object({ name: z.string(), code: z.string().length(3), lat: z.number(), lon: z.number() });

export const Flights = z.object({
  intro: z.string(),
  to: Airport,
  /** Map frame: [[west, south], [east, north]]. */
  bounds: z.tuple([z.tuple([z.number(), z.number()]), z.tuple([z.number(), z.number()])]),
  /** Airports with a non-stop flight. `label` is the side its name sits on. */
  hubs: z.array(Airport.extend({ text: z.string(), label: z.enum(["left", "right", "above", "below"]) })).min(1),
  /** Kerala airports. `via` is the hub code the usual connection goes through. */
  origins: z.array(Airport.extend({ nameMl: z.string(), via: z.string().length(3), fare: z.string(), text: z.string() })).min(1),
  notes: z.array(z.string()).default([]),
  checked: z.string(),
});

export const Reel = z.object({
  platform: z.enum(["instagram", "youtube"]),
  url: z.url(),
  title: z.string(),
});

export const Trip = z.object({
  slug,
  /** Extra short URLs that redirect here, e.g. ["kolu"]. */
  shortSlugs: z.array(slug).default([]),
  status: z.enum(["draft", "published"]),
  order: z.number().default(0),
  title: z.string(),
  titleMl: z.string(),
  /** The big hero lines: first place large, the rest smaller. */
  places: z.array(Place).min(1),
  /** Optional smaller line under the places, e.g. "in winter". */
  titleSuffix: z.string().optional(),
  hook: z.string(),
  /** Short line for cards and the link preview, e.g. "3 days · from Kochi". */
  tagline: z.string(),
  /** Prefilled WhatsApp message; the page URL is added after it. */
  shareText: z.string(),
  /** tea: Kolukkumalai sunrise. snow: Spiti night. pine: a winter evening in a deodar valley (Jibhi).
   *  valley: dusk in the Parvati valley, the river, hot-spring steam and Tosh on the slope (Manali–Kasol).
   *  himal: dawn over Machhapuchhre's fishtail peak, Phewa Lake and a stupa with prayer flags (Nepal).
   *  dal: a winter evening on Dal Lake, a shikara and houseboats, the Gulmarg gondola on the snow slopes (Kashmir).
   *  nilgiri: a misty morning in the Nilgiris, cars climbing the Coonoor ghat and Emerald Lake with pedal swans (Ooty).
   *  andaman: sunset in Thailand, Wat Arun lit across the river, Krabi's karsts and a longtail boat (Thailand).
   *  summit: before dawn on Kedarkantha, headlamps climbing to the summit flag above lit tents (Kedarkantha).
   *  desert: sunset behind Jaisalmer Fort, a camel caravan on the dunes and a camp fire (Rajasthan).
   *  bhutan: dawn over Paro, the sun behind Tiger's Nest on its cliff, pilgrims on the trail and prayer flags (Bhutan).
   *  meghalaya: rain over Sohra, a waterfall down the gorge wall, trekkers on the Nongriat double-decker root bridge and a Dawki boat on clear water (Meghalaya).
   *  pahalgam: heavy snowfall over Betaab Valley, the Lidder running between white banks and a union taxi (Pahalgam).
   *  lakshadweep: sunrise over the lagoon, the passenger ship on the horizon, palms on a sand islet and a tour boat on turquoise water (Lakshadweep).
   *  radhanagar: a clear day in the Andamans, the ship from Chennai crossing a turquoise bay, a rainforest headland, a white beach and the flight home overhead (Andaman).
   *  valparai: a misty morning at Athirappilly Falls, a tea hill with a hairpin road behind and two friends riding past (Valparai).
   *  coorg: sunrise at Mandalpatti, hills rising out of a sea of clouds, a jeep full of friends and ripe coffee beside the road (Coorg).
   *  tawang: a winter evening at Tawang Monastery, its windows lit on a snow ridge, prayer flags and a cab on chains coming in from Sela (Tawang).
   *  dhanushkodi: a hazy afternoon at the end of the road, the train on the Pamban bridge, the ruined church and a pillar between two seas (Dhanushkodi).
   *  gokarna: just after sunrise on the cliff above Paradise Beach, five coves and red headlands running to the temple, a boat and a leaping dolphin (Gokarna).
   *  gavi: first light over the Kakki reservoir, the KSRTC bus crossing the dam between two forests and elephants at the stream below (Gavi). */
  /** Outside India: listed under the "Abroad" filter. */
  abroad: z.boolean().default(false),
  scene: z.enum(["tea", "snow", "pine", "valley", "himal", "dal", "nilgiri", "andaman", "summit", "desert", "bhutan", "meghalaya", "pahalgam", "lakshadweep", "radhanagar", "valparai", "coorg", "tawang", "dhanushkodi", "gokarna", "gavi"]),
  heroGradient: z.tuple([hex, hex]),
  accent: hex,
  chips: z.array(Chip).max(5),
  atAGlance: z.array(Fact).min(1),
  route: z.object({
    stops: z.array(Stop).min(2),
    lineGeoJSON: z.object({ type: z.literal("FeatureCollection"), features: z.array(LineFeature).min(1) }),
    approx: z.boolean(),
    /** A second map for the last stops, when they sit too close together to tell apart on the main one. `fromStop` is a stop number (1 = first). */
    closeUp: z.object({ fromStop: z.number().int().min(2), title: z.string(), text: z.string() }).optional(),
  }),
  /** Flight options for a far-off place, drawn as their own section with a map. */
  flights: Flights.optional(),
  /** When timings, closures and road info were last checked, e.g. "Dec 2026". */
  infoChecked: z.string(),
  days: z.array(Day).min(1),
  /** Places to add if there are more days than the plan needs. */
  moreDays: z.array(z.object({ name: z.string(), from: z.string(), text: z.string() })).default([]),
  budget: Budget,
  beforeYouGo: z.object({
    book: z.array(z.string()).default([]),
    money: z.array(z.string()).default([]),
    packing: z.array(z.string()).default([]),
    safety: z.array(z.string()).default([]),
  }),
  reels: z.array(Reel).default([]),
  /** The trip's PDF: a share link, or a file in public/pdf served from "/pdf/...". Shown as "Download the PDF";
   *  without it the page offers print-to-PDF, which in-app browsers (Instagram, WhatsApp) cannot do. */
  pdf: z.union([z.url(), z.string().regex(/^\/pdf\/[\w.-]+\.pdf$/)]).optional(),
  sources: z.array(z.object({ title: z.string(), url: z.url() })).default([]),
});

export type Trip = z.infer<typeof Trip>;
export type Day = z.infer<typeof Day>;
export type BudgetT = z.infer<typeof Budget>;
export type BudgetItemT = z.infer<typeof BudgetItem>;
export type StopT = z.infer<typeof Stop>;
export type PlaceT = z.infer<typeof Place>;
