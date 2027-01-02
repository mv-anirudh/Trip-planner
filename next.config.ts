import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import type { NextConfig } from "next";

/** Short links such as /kolu → /kolukkumalai-vattavada and /newyear → /events/new-year-2027-kerala, read from each trip's shortSlugs. Query strings (UTM tags) carry over. */
function shortLinks() {
  const read = (folder: string, base: string) => {
    const dir = path.join(process.cwd(), "content", folder);
    return readdirSync(dir)
      .filter((f) => f.endsWith(".json"))
      .flatMap((f) => {
        const page = JSON.parse(readFileSync(path.join(dir, f), "utf8")) as { slug: string; shortSlugs?: string[] };
        return (page.shortSlugs ?? []).map((s) => ({ source: `/${s}`, destination: `${base}/${page.slug}`, permanent: false }));
      });
  };
  // trips live at /<slug>, event guides at /events/<slug>, trek guides at /treks/<slug>
  return [...read("trips", ""), ...read("events", "/events"), ...read("treks", "/treks")];
}

const nextConfig: NextConfig = {
  async redirects() {
    return [
      ...shortLinks(),
      // the leave calendar took the place of the events list; the New Year guide keeps its own address
      ...["/events", "/leave", "/calendar", "/2027-holidays", "/holidays-2027"].map((source) => ({ source, destination: "/holidays", permanent: false })),
    ];
  },
  // The Malayalam cuts in public/fonts never change under the same name: cache them for a year.
  // Make a new file name if they are ever regenerated.
  async headers() {
    return [{ source: "/fonts/:file*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] }];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
