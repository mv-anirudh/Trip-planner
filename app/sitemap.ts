import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";
import { publishedTrips } from "@/lib/trips";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  return [
    { url: new URL("/", base).toString() },
    { url: new URL("/trips", base).toString() },
    { url: new URL("/about", base).toString() },
    ...publishedTrips().map((t) => ({ url: new URL(`/${t.slug}`, base).toString() })),
  ];
}
