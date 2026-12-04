import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import type { NextConfig } from "next";

/** Short links such as /kolu → /kolukkumalai-vattavada, read from each trip's shortSlugs. Query strings (UTM tags) carry over. */
function shortLinks() {
  const dir = path.join(process.cwd(), "content", "trips");
  return readdirSync(dir)
    .filter((f) => f.endsWith(".json"))
    .flatMap((f) => {
      const trip = JSON.parse(readFileSync(path.join(dir, f), "utf8")) as { slug: string; shortSlugs?: string[] };
      return (trip.shortSlugs ?? []).map((s) => ({ source: `/${s}`, destination: `/${trip.slug}`, permanent: false }));
    });
}

const nextConfig: NextConfig = {
  // The stylesheet is small; inlining it saves a render-blocking round trip on slow mobile data.
  experimental: { inlineCss: true },
  async redirects() {
    return shortLinks();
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
