import type { MetadataRoute } from "next";
import { publishedEvents } from "@/lib/events";
import { siteUrl } from "@/lib/site";
import { trekPages } from "@/lib/treks";
import { publishedTrips } from "@/lib/trips";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  return [
    { url: new URL("/", base).toString() },
    { url: new URL("/trips", base).toString() },
    ...["/about", "/faq", "/contact", "/privacy", "/terms"].map((p) => ({ url: new URL(p, base).toString() })),
    ...publishedTrips().map((t) => ({ url: new URL(`/${t.slug}`, base).toString() })),
    // /events redirects while there is only one guide, so it is listed only when it is a real list
    ...(publishedEvents().length > 1 ? [{ url: new URL("/events", base).toString() }] : []),
    ...publishedEvents().map((g) => ({ url: new URL(`/events/${g.slug}`, base).toString() })),
    { url: new URL("/treks", base).toString() },
    ...trekPages().map((t) => ({ url: new URL(`/treks/${t.slug}`, base).toString() })),
  ];
}
