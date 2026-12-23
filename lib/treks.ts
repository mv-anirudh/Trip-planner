import "server-only";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { Trek } from "./trekSchema";

const DIR = path.join(process.cwd(), "content", "treks");

let cache: Trek[] | null = null;

/** Every trek file, validated, highest `order` first. A broken file fails the build with its name and the bad field. */
export function allTreks(): Trek[] {
  if (cache) return cache;
  const treks = readdirSync(DIR)
    .filter((f) => f.endsWith(".json"))
    .map((file) => {
      const parsed = Trek.safeParse(JSON.parse(readFileSync(path.join(DIR, file), "utf8")));
      if (!parsed.success) {
        throw new Error(`content/treks/${file} is invalid:\n${parsed.error.issues.map((i) => `  ${i.path.join(".")}: ${i.message}`).join("\n")}`);
      }
      if (`${parsed.data.slug}.json` !== file) throw new Error(`content/treks/${file}: slug must match the file name`);
      return parsed.data;
    })
    .sort((a, b) => b.order - a.order);
  cache = treks;
  return treks;
}

/** Published treks; drafts show only in `next dev`. */
export function publishedTreks(): Trek[] {
  const dev = process.env.NODE_ENV === "development";
  return allTreks().filter((t) => dev || t.status === "published");
}

/** Treks with a page of their own under /treks (the rest link to their trip page). */
export function trekPages(): Trek[] {
  return publishedTreks().filter((t) => !t.tripSlug);
}

export function getTrek(slug: string): Trek | undefined {
  return trekPages().find((t) => t.slug === slug);
}

export const trekHref = (t: Trek) => (t.tripSlug ? `/${t.tripSlug}` : `/treks/${t.slug}`);
