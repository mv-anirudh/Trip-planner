import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { SiteFooter } from "@/components/brand/SiteFooter";
import { AtAGlance } from "@/components/trip/AtAGlance";
import { BeforeYouGo } from "@/components/trip/BeforeYouGo";
import { Budget } from "@/components/trip/Budget";
import { DayTimeline } from "@/components/trip/DayTimeline";
import { Disclaimer } from "@/components/trip/Disclaimer";
import { EndCard } from "@/components/trip/EndCard";
import { FlightRoutes } from "@/components/trip/FlightRoutes";
import { Hero } from "@/components/trip/Hero";
import { MoreDays } from "@/components/trip/MoreDays";
import { ReelLinks } from "@/components/trip/ReelLinks";
import { RouteMap } from "@/components/trip/RouteMap";
import { ScrollCue } from "@/components/trip/ScrollCue";
import { SectionNav } from "@/components/trip/SectionNav";
import { JsonLd } from "@/components/info/JsonLd";
import { StickyBar } from "@/components/trip/StickyBar";
import { siteUrl } from "@/lib/site";
import { getTrip, publishedTrips } from "@/lib/trips";

// Every trip page is built ahead of time; unknown slugs get the 404 page.
export const dynamicParams = false;

export function generateStaticParams() {
  return publishedTrips().map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const trip = getTrip(slug);
  if (!trip) return {};
  const description = `${trip.tagline}. ${trip.hook}`;
  return {
    title: trip.title,
    description,
    alternates: { canonical: `/${trip.slug}` },
    openGraph: { title: `${trip.title} · ${trip.tagline}`, description, url: `/${trip.slug}`, type: "article" },
    twitter: { card: "summary_large_image", title: trip.title, description },
  };
}

export default async function TripPage({ params }: PageProps<"/[slug]">) {
  const { slug } = await params;
  const trip = getTrip(slug);
  if (!trip) notFound();
  const shareUrl = new URL(`/${trip.slug}`, siteUrl()).toString();

  return (
    <div style={{ "--trip-accent": trip.accent } as CSSProperties}>
      <div className="read-progress no-print fixed inset-x-0 top-0 z-50 h-1 origin-left bg-red" aria-hidden="true" />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "TouristTrip",
          name: trip.title,
          description: trip.hook,
          url: shareUrl,
          itinerary: trip.route.stops.map((s) => ({ "@type": "Place", name: s.name, geo: { "@type": "GeoCoordinates", latitude: s.lat, longitude: s.lon } })),
        }}
      />
      <Hero trip={trip} shareUrl={shareUrl} />
      <SectionNav
        items={[
          { id: "glance", label: "At a glance" },
          { id: "route", label: "Map" },
          { id: "days", label: "Days" },
          ...(trip.flights ? [{ id: "flights", label: "Flights" }] : []),
          { id: "budget", label: "Budget" },
          { id: "before", label: "Before you go" },
        ]}
      />
      <main id="main" className="mx-auto flex max-w-3xl flex-col gap-16 px-5 pt-12 sm:px-6">
        <AtAGlance trip={trip} />
        <RouteMap trip={trip} />
        <DayTimeline trip={trip} />
        <MoreDays trip={trip} />
        <FlightRoutes trip={trip} />
        <Budget trip={trip} />
        <BeforeYouGo trip={trip} />
        <ReelLinks trip={trip} />
        <EndCard trip={trip} shareUrl={shareUrl} />
        <Disclaimer trip={trip} />
      </main>
      <SiteFooter stickyGap />
      <StickyBar trip={trip} shareUrl={shareUrl} />
      <ScrollCue />
    </div>
  );
}
