import Link from "next/link";
import { Kuttan } from "@/components/brand/Kuttan";
import { LogoLink } from "@/components/brand/Logo";
import { SiteFooter } from "@/components/brand/SiteFooter";
import { EventBanner } from "@/components/events/EventBanner";
import { TreksBanner } from "@/components/treks/TreksBanner";
import { HeroTour } from "@/components/home/HeroTour";
import { MoodPicker } from "@/components/home/MoodPicker";
import { PosterCard } from "@/components/home/TripCard";
import { TripsArrival } from "@/components/home/TripsArrival";
import { ScrollCue } from "@/components/trip/ScrollCue";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { summarise, thousands } from "@/lib/catalog";
import { upcomingEvents } from "@/lib/events";
import { SITE, siteUrl } from "@/lib/site";
import { ev } from "@/lib/track";
import { publishedTreks } from "@/lib/treks";
import { publishedTrips } from "@/lib/trips";

export default function Home() {
  const all = [...publishedTrips()].sort((a, b) => b.order - a.order);
  const total = all.length;
  const slides = all.slice(0, 8).map((trip) => {
    const s = summarise(trip);
    return {
      slug: trip.slug,
      name: [s.lead.name, s.lead.more].filter(Boolean).join(" "),
      nameMl: s.lead.nameMl,
      scene: trip.scene,
      sky: trip.heroGradient,
      when: s.when,
      price: s.budget ? thousands(s.budget.min) : null,
    };
  });
  // the mood deck starts on the second newest: the hero already opens on the newest
  const picks = [...all.slice(1), all[0]].map((trip) => {
    const s = summarise(trip);
    const price = s.budget ? `, ${thousands(s.budget.min)} മുതൽ per person` : "";
    return {
      slug: trip.slug,
      name: s.name,
      tags: s.tags,
      card: <PosterCard trip={trip} />,
      message: `നമുക്ക് ${s.nameMl} പോയാലോ? ${s.when}${price}. Full plan ഇവിടെ:`,
      url: new URL(`/${trip.slug}`, siteUrl()).toString(),
    };
  });
  // what's on soon: shown above the trips until its night is over
  const events = upcomingEvents();
  const treks = publishedTreks();
  return (
    <>
      <TripsArrival />
      <ScrollCue target="trips" label="See the trips" labelMl="താഴേക്ക്" phoneOnly aboveBar={false} />
      <HeroTour
        slides={slides}
        total={total}
        nav={
          <div className="mx-auto flex max-w-5xl items-center justify-between px-4 pt-3 sm:px-6">
            <LogoLink tone="inherit" />
            <nav aria-label="Sections" className="flex items-center">
              <Link href="/treks" className="inline-flex min-h-11 items-center rounded-full px-3 text-sm font-bold hover:underline">
                Treks
              </Link>
              <Link href="/about" className="inline-flex min-h-11 items-center rounded-full px-3 text-sm font-bold hover:underline">
                About
              </Link>
            </nav>
          </div>
        }
      />

      <main id="trips" className="mx-auto max-w-5xl scroll-mt-4 px-5 pt-4 sm:px-6 sm:pt-10">
        {events.length > 0 && (
          <section aria-label="Coming up" className="mb-10 flex flex-col gap-4">
            {events.map((g) => (
              <EventBanner key={g.slug} g={{ slug: g.slug, title: g.title, stampMl: g.stampMl, hook: g.hook, startsOn: g.startsOn, endsAt: g.endsAt, count: g.places.length }} />
            ))}
          </section>
        )}
        <TreksBanner lead={treks[0]} />
        <div className="mt-10">
          <MoodPicker picks={picks}>
            <Kuttan pose="idle" className="h-20 w-auto shrink-0" />
          </MoodPicker>
        </div>

        <div className="mt-14">
          <SectionHeading id="latest-trips" en="Latest trips" ml="പുതിയ യാത്രകൾ" />
        </div>
        <Reveal kind="rise" threshold={0.05}>
          <ul className="poster-grid">
            {all.slice(0, 6).map((t) => (
              <li key={t.slug}>
                <PosterCard trip={t} />
              </li>
            ))}
          </ul>
        </Reveal>
        <p className="mt-3 text-sm font-semibold text-ink-soft">Budgets are estimates, per person.</p>
        <Link href="/trips" {...ev("See all trips")} className="mt-5 flex min-h-14 items-center justify-center gap-2 rounded-full border-2 border-ink bg-paper px-6 font-bold transition-colors hover:bg-ink hover:text-sun">
          See all {total} trips <Icon name="arrow" size={18} />
        </Link>
        <div className="mt-10 flex items-center gap-4 rounded-[28px] bg-tip p-5 sm:gap-6 sm:p-6">
          <Kuttan pose="idle" className="h-24 w-auto shrink-0 sm:h-28" />
          <p className="text-lg leading-snug">
            <strong className="mb-1.5 block font-poster text-2xl">Next reel, next plan</strong>
            <a href={SITE.instagram} rel="noopener" className="font-bold underline decoration-2 underline-offset-4">
              {SITE.handle}
            </a>{" "}
            follow ചെയ്തോ. Reel വരുന്ന അന്ന് തന്നെ plan ഇവിടെ ഉണ്ടാകും.
          </p>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
