import "server-only";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { EventGuide } from "./eventSchema";

const DIR = path.join(process.cwd(), "content", "events");

let cache: EventGuide[] | null = null;

/** Every event guide file, validated, newest first. A broken file fails the build with its name and the bad field. */
export function allEvents(): EventGuide[] {
  if (cache) return cache;
  const guides = readdirSync(DIR)
    .filter((f) => f.endsWith(".json"))
    .map((file) => {
      const parsed = EventGuide.safeParse(JSON.parse(readFileSync(path.join(DIR, file), "utf8")));
      if (!parsed.success) {
        throw new Error(`content/events/${file} is invalid:\n${parsed.error.issues.map((i) => `  ${i.path.join(".")}: ${i.message}`).join("\n")}`);
      }
      if (`${parsed.data.slug}.json` !== file) throw new Error(`content/events/${file}: slug must match the file name`);
      const ids = parsed.data.places.map((p) => p.id);
      if (new Set(ids).size !== ids.length) throw new Error(`content/events/${file}: place ids must be unique`);
      const filters = new Set(parsed.data.filters.map((f) => f.id));
      for (const p of parsed.data.places) {
        if (!p.link && !p.bookHint) throw new Error(`content/events/${file}: ${p.id} needs a link or a bookHint`);
        for (const t of p.tags) if (!filters.has(t)) throw new Error(`content/events/${file}: ${p.id} has tag "${t}", which isn't in filters`);
      }
      return parsed.data;
    })
    .sort((a, b) => b.order - a.order);
  cache = guides;
  return guides;
}

/** Published guides; drafts show only in `next dev`. */
export function publishedEvents(): EventGuide[] {
  const dev = process.env.NODE_ENV === "development";
  return allEvents().filter((g) => dev || g.status === "published");
}

export function getEvent(slug: string): EventGuide | undefined {
  return publishedEvents().find((g) => g.slug === slug);
}

/** Guides whose night hasn't passed yet, as of build time; the home banner also re-checks in the browser. */
export function upcomingEvents(now = Date.now()): EventGuide[] {
  return publishedEvents().filter((g) => Date.parse(g.endsAt) > now);
}
