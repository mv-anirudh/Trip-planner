import type { Metadata } from "next";
import { SiteHeader } from "@/components/brand/SiteHeader";
import { SiteFooter } from "@/components/brand/SiteFooter";
import { PosterCard } from "@/components/home/TripCard";
import { TripExplorer } from "@/components/home/TripExplorer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { summarise } from "@/lib/catalog";
import { publishedTrips } from "@/lib/trips";

export const metadata: Metadata = {
  title: "All trips",
  description: "Every Kuttante Koode trip plan. Pick by mood: a weekend, a small budget, snow or abroad.",
  alternates: { canonical: "/trips" },
};

export default function Trips() {
  const entries = [...publishedTrips()]
    .sort((a, b) => b.order - a.order)
    .map((trip) => {
      const { slug, tags } = summarise(trip);
      const text = [trip.title, trip.titleMl, ...trip.places.flatMap((p) => [p.name, p.nameMl]), ...trip.route.stops.flatMap((s) => [s.name, s.nameMl])].join(" ").toLowerCase();
      return { slug, tags, text, card: <PosterCard trip={trip} prefetch={false} /> };
    });
  return (
    <>
      <SiteHeader />
      <main id="main" className="mx-auto max-w-5xl px-5 pt-5 sm:px-6 sm:pt-8">
        <SectionHeading as="h1" id="all-trips-heading" en="All trips" ml="എല്ലാ യാത്രകളും" />
        <TripExplorer entries={entries} />
      </main>
      <SiteFooter />
    </>
  );
}
