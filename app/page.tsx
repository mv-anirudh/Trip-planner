import type { CSSProperties } from "react";
import Link from "next/link";
import { Kuttan } from "@/components/brand/Kuttan";
import { LogoLink } from "@/components/brand/Logo";
import { SiteFooter } from "@/components/brand/SiteFooter";
import { TripCard } from "@/components/home/TripCard";
import { TripsArrival } from "@/components/home/TripsArrival";
import { HeroScene } from "@/components/scenery/HeroScene";
import { Icon } from "@/components/ui/Icon";
import { Ml } from "@/components/ui/Ml";
import { Reveal } from "@/components/ui/Reveal";
import { HillEdge } from "@/components/scenery/HillEdge";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SITE } from "@/lib/site";
import { publishedTrips } from "@/lib/trips";

export default function Home() {
  const trips = publishedTrips();
  return (
    <>
      <TripsArrival />
      <header className="grain relative overflow-hidden" style={{ background: "linear-gradient(180deg, #fbdca8 0%, #f7eed6 70%)" }}>
        <Reveal kind="loop" className="absolute inset-x-0 bottom-0 h-[min(72vw,440px)] md:h-[clamp(300px,30vw,500px)]">
          <HeroScene scene="home" />
        </Reveal>
        <HillEdge />
        <div className="relative z-[2] mx-auto flex max-w-5xl items-center justify-between px-4 pt-3 sm:px-6">
          <LogoLink />
          <Link href="/about" className="inline-flex min-h-11 items-center rounded-full px-3 text-sm font-bold hover:underline">
            About
          </Link>
        </div>
        <div className="hero-copy relative z-[2] mx-auto max-w-5xl px-5 pt-8 pb-[min(66vw,380px)] sm:px-6 md:pt-14 md:pb-[clamp(280px,28vw,470px)]">
          <h1 style={{ "--d": 0 } as CSSProperties}>
            <span className="font-poster block text-[clamp(3.4rem,18vw,6rem)]">Kuttante Koode</span>
            <Ml className="font-poster-ml mt-1 block text-[clamp(1.6rem,8vw,2.6rem)] text-green-deep">{SITE.nameMl}</Ml>
          </h1>
          <p className="mt-4 max-w-[32ch] text-lg leading-snug font-semibold sm:text-xl" style={{ "--d": 1 } as CSSProperties}>
            Trip plans from the reels. Day by day, with the route, the budget and what to book.
          </p>
          <a href="#trips" className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-6 font-bold text-sun transition-transform hover:-translate-y-0.5" style={{ "--d": 2 } as CSSProperties}>
            See the trips <Icon name="arrow" size={18} className="rotate-90" />
          </a>
        </div>
      </header>

      <main id="trips" className="mx-auto max-w-5xl scroll-mt-4 px-5 pt-14 sm:px-6">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-3 [&_h2]:mb-0">
          <SectionHeading id="trips-heading" en="Trips" ml="യാത്രകൾ" />
          <p className="max-w-[34ch] pb-1 leading-snug font-semibold text-ink-soft">
            Every plan has the route map, a day-by-day plan and a budget planner you can share with your friends.
          </p>
        </div>
        <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-7">
          {trips.map((t, i) => (
            <Reveal as="li" kind="rise" key={t.slug} threshold={0.15} className="h-full" style={{ "--i": i } as CSSProperties}>
              <TripCard trip={t} index={i} />
            </Reveal>
          ))}
        </ul>
        <div className="mt-10 flex items-center gap-4 rounded-[28px] border-2 border-dashed border-line p-5 sm:gap-6 sm:p-6">
          <Kuttan pose="idle" className="h-24 w-auto shrink-0 sm:h-28" />
          <p className="text-lg leading-snug">
            <strong className="block font-poster text-2xl">Next reel, next plan</strong>
            Follow{" "}
            <a href={SITE.instagram} rel="noopener" className="font-bold underline decoration-2 underline-offset-4">
              {SITE.handle}
            </a>{" "}
            and the plan lands here the day the reel goes up.
          </p>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
