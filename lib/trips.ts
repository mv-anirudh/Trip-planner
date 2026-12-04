import "server-only";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { Trip } from "./schema";

const DIR = path.join(process.cwd(), "content", "trips");

let cache: Trip[] | null = null;

/** Every trip file, validated. A broken file fails the build with its name and the bad field. */
export function allTrips(): Trip[] {
  if (cache) return cache;
  const trips = readdirSync(DIR)
    .filter((f) => f.endsWith(".json"))
    .map((file) => {
      const raw = JSON.parse(readFileSync(path.join(DIR, file), "utf8"));
      const parsed = Trip.safeParse(raw);
      if (!parsed.success) {
        throw new Error(`content/trips/${file} is invalid:\n${parsed.error.issues.map((i) => `  ${i.path.join(".")}: ${i.message}`).join("\n")}`);
      }
      if (`${parsed.data.slug}.json` !== file) throw new Error(`content/trips/${file}: slug must match the file name`);
      return parsed.data;
    })
    .sort((a, b) => a.order - b.order);
  cache = trips;
  return trips;
}

/** Published trips; drafts show only in `next dev`. */
export function publishedTrips(): Trip[] {
  const dev = process.env.NODE_ENV === "development";
  return allTrips().filter((t) => dev || t.status === "published");
}

export function getTrip(slug: string): Trip | undefined {
  return publishedTrips().find((t) => t.slug === slug);
}
