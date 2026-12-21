import type { Metadata } from "next";
import Link from "next/link";
import { LogoLink } from "@/components/brand/Logo";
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
  return (
    <>
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 pt-3 sm:px-6">
        <LogoLink />
        <Link href="/trips" className="inline-flex min-h-11 items-center rounded-full px-3 text-sm font-bold hover:underline">
          All trips
        </Link>
      </div>
      <main className="mx-auto max-w-3xl px-5 pt-5 sm:px-6 sm:pt-8">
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
