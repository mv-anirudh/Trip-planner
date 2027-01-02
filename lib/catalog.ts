/** What the trip cards and the filters read off a trip. */
import { total } from "./budget";
import type { Trip } from "./schema";

const SNOW: Trip["scene"][] = ["snow", "pine", "valley", "dal", "summit", "pahalgam", "tawang"];

export const FILTERS = [
  { id: "short", label: "Weekend മതി" },
  { id: "under10k", label: "Under ₹10k" },
  { id: "snow", label: "Snow വേണം" },
  { id: "abroad", label: "Abroad പോണം" },
  { id: "kerala", label: "Kerala-ൽ നിന്ന്" },
] as const;

export type FilterId = (typeof FILTERS)[number]["id"];

export type Summary = {
  slug: string;
  nameMl: string;
  name: string;
  suffix?: string;
  /** The first place alone, for small cards, with a note of how many more there are. */
  lead: { name: string; nameMl: string; more: string };
  /** "5 days · from Kochi" */
  when: string;
  /** Per person, when the budget covers the whole trip. */
  budget: { min: number; max: number } | null;
  tags: FilterId[];
};

export function summarise(trip: Trip): Summary {
  const budget = trip.budget.status === "ready" && !trip.budget.partial && trip.budget.items.length ? total(trip.budget.items, trip.budget.groupDefault) : null;
  const [days, from] = trip.tagline.split("·").map((s) => s.trim());
  const start = trip.route.stops[0];
  const tags: Record<FilterId, boolean> = {
    short: parseInt(days, 10) <= 3,
    // the plan's first stop is in Kerala (south of ~12.8°N)
    kerala: start.lat < 12.8 && start.lon > 74.8 && start.lon < 77.5,
    under10k: budget !== null && budget.min < 10000,
    snow: SNOW.includes(trip.scene),
    abroad: trip.abroad,
  };
  return {
    slug: trip.slug,
    nameMl: trip.titleMl.split(",")[0],
    name: trip.places.map((p) => p.name).join(" + "),
    suffix: trip.titleSuffix,
    lead: {
      name: trip.places[0].name,
      nameMl: trip.places[0].nameMl,
      more: trip.places.length === 2 ? `+ ${trip.places[1].name}` : trip.places.length > 2 ? `+ ${trip.places.length - 1} more` : "",
    },
    when: [parseInt(days, 10) === 1 ? "1 day" : `${parseInt(days, 10)} days`, from].filter(Boolean).join(" · "),
    budget,
    tags: FILTERS.map((f) => f.id).filter((id) => tags[id]),
  };
}

/** ₹43,880 → "₹43.9k", and ₹666 → "₹700" */
export const thousands = (n: number) => n < 950 ? `₹${Math.round(n / 100) * 100}` : `₹${(Math.round(n / 100) / 10).toLocaleString("en-IN", { maximumFractionDigits: 1 })}k`;
