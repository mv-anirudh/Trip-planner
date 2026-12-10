import type { Metadata } from "next";
import Link from "next/link";
import { LogoLink } from "@/components/brand/Logo";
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
      return { slug, tags, card: <PosterCard trip={trip} /> };
    });
  return (
    <>
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 pt-3 sm:px-6">
        <LogoLink />
        <Link href="/about" className="inline-flex min-h-11 items-center rounded-full px-3 text-sm font-bold hover:underline">
          About
        </Link>
      </div>
      <main className="mx-auto max-w-5xl px-5 pt-5 sm:px-6 sm:pt-8">
        <SectionHeading as="h1" id="all-trips-heading" en="All trips" ml="എല്ലാ യാത്രകളും" />
        <TripExplorer entries={entries} />
      </main>
      <SiteFooter />
    </>
  );
}
