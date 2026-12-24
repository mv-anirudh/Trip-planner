import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { SiteHeader } from "@/components/brand/SiteHeader";
import { SiteFooter } from "@/components/brand/SiteFooter";
import { EventBanner } from "@/components/events/EventBanner";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { publishedEvents } from "@/lib/events";

export const metadata: Metadata = {
  title: "Events",
  description: "Kuttante Koode event guides: what's on, where and how much, on a map.",
  alternates: { canonical: "/events" },
};

export default function Events() {
  const guides = publishedEvents();
  // with a single guide there is nothing to choose from: open it
  if (guides.length === 1) redirect(`/events/${guides[0].slug}`);
  return (
    <>
      <SiteHeader />
      <main id="main" className="mx-auto max-w-3xl px-5 pt-5 sm:px-6 sm:pt-8">
        <SectionHeading as="h1" id="events-heading" en="Events" ml="പരിപാടികൾ" />
        <p className="-mt-2 mb-6 max-w-[48ch] text-lg leading-snug">Nights out and festivals worth planning for: what&apos;s on, where, when and what the tickets cost.</p>
        <ul className="flex flex-col gap-4">
          {guides.map((g) => (
            <li key={g.slug}>
              <EventBanner g={{ slug: g.slug, title: g.title, stampMl: g.stampMl, hook: g.hook, startsOn: g.startsOn, endsAt: g.endsAt, count: g.places.length }} />
            </li>
          ))}
        </ul>
      </main>
      <SiteFooter />
    </>
  );
}
