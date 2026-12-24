import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { CoffeeLink } from "@/components/brand/CoffeeLink";
import { Kuttan } from "@/components/brand/Kuttan";
import { SiteHeader } from "@/components/brand/SiteHeader";
import { SiteFooter } from "@/components/brand/SiteFooter";
import { HillEdge } from "@/components/scenery/HillEdge";
import { HeroScene } from "@/components/scenery/HeroScene";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Ml } from "@/components/ui/Ml";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "Kuttante Koode makes short Malayalam reels that turn a trip into a plan you can follow. Every reel gets a free plan page.",
  alternates: { canonical: "/about" },
};

const ON_EVERY_PLAN: { icon: IconName; title: string; text: string }[] = [
  { icon: "map", title: "Route map", text: "Watch the route draw itself, then open the live map when you need the roads." },
  { icon: "days", title: "Day by day", text: "Where to go, what time to leave and where to sleep each night." },
  { icon: "budget", title: "Budget planner", text: "Set how many friends are going, switch off what you'll skip, and send it to the group." },
  { icon: "bag", title: "Before you go", text: "What to book, what cash to carry, and a packing list you can tick off." },
];

export default function About() {
  return (
    <>
      <header className="grain relative overflow-hidden" style={{ background: "linear-gradient(180deg, #fbdca8 0%, #f7eed6 75%)" }}>
        <Reveal kind="loop" className="absolute inset-x-0 bottom-0 h-[min(60vw,340px)] md:h-[clamp(260px,26vw,420px)]">
          <HeroScene scene="home" />
        </Reveal>
        <HillEdge />
        <div className="relative z-[2]">
          <SiteHeader />
        </div>
        <div className="hero-copy relative z-[2] mx-auto flex max-w-5xl items-end gap-4 px-5 pt-8 pb-[min(50vw,280px)] sm:px-6 md:pb-[clamp(220px,22vw,360px)]">
          <h1 className="flex-1" style={{ "--d": 0 } as CSSProperties}>
            <span className="font-poster block text-[clamp(3rem,16vw,6rem)]">Hi, I&apos;m Kuttan</span>
            <Ml className="font-poster-ml mt-1 block text-[clamp(1.4rem,7vw,2.2rem)] text-green-deep">{SITE.nameMl}</Ml>
            <span className="mt-4 block max-w-[34ch] text-lg leading-snug font-semibold sm:text-xl">
              The traveller in the reels. Every reel turns a trip into a plan you can actually follow, and every plan lives here, free.
            </span>
          </h1>
          <Kuttan className="relative z-[3] h-40 w-auto shrink-0 sm:h-56" />
        </div>
      </header>

      <main id="main" className="mx-auto flex max-w-3xl flex-col gap-16 px-5 pt-12 sm:px-6">
        <section aria-labelledby="every-plan">
          <SectionHeading id="every-plan" en="On every plan" ml="ഓരോ plan-ലും" />
          <ul className="grid gap-x-8 sm:grid-cols-2">
            {ON_EVERY_PLAN.map((f) => (
              <li key={f.title} className="flex gap-4 border-b border-dashed border-line py-5">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-ink text-sun" aria-hidden="true">
                  <Icon name={f.icon} size={22} />
                </span>
                <span>
                  <strong className="block text-lg">{f.title}</strong>
                  <span className="leading-snug text-ink-soft">{f.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="how" className="max-w-[62ch]">
          <SectionHeading id="how" en="How the plans are made" ml="Plan എങ്ങനെ?" />
          <div className="flex flex-col gap-4 text-lg leading-relaxed">
            <p>
              Each plan is researched for the season, road closures, train and bus timings, and current prices, then checked again before the reel goes up. The date it was
              last checked is on every page. We haven&apos;t travelled these trips ourselves.
            </p>
            <p>
              Treat it as a solid starting point, not a booking. Prices are estimates and roads change, so confirm stays and conditions before you go.
            </p>
            <p>
              Found something out of date? Send a DM on{" "}
              <a href={SITE.instagram} rel="noopener" className="font-bold underline decoration-2 underline-offset-4">
                Instagram
              </a>{" "}
              and the plan gets fixed.
            </p>
          </div>
        </section>

        {SITE.coffee && (
          <section aria-labelledby="support" className="grain on-dark relative overflow-hidden rounded-[32px] bg-ink px-6 py-8 text-paper sm:px-8">
            <h2 id="support" className="font-poster text-[clamp(2.2rem,10vw,3.2rem)] text-sun">
              Like the plans?
            </h2>
            <p className="mt-2 mb-6 max-w-[40ch] text-lg leading-snug">
              They&apos;re free and they stay free, with no ads and no paid links. If one saved you a morning of planning, a coffee keeps the next one coming.
            </p>
            <CoffeeLink size="lg" />
          </section>
        )}

        <ul className="flex flex-wrap gap-3">
          <li>
            <a href={SITE.instagram} rel="noopener" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-5 font-bold text-sun transition-transform active:scale-[0.97]">
              <Icon name="instagram" /> Instagram {SITE.handle}
            </a>
          </li>
          {SITE.youtube && (
            <li>
              <a href={SITE.youtube} rel="noopener" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-red-deep px-5 font-bold text-white">
                <Icon name="youtube" /> YouTube
              </a>
            </li>
          )}
        </ul>
      </main>
      <SiteFooter coffee={false} />
    </>
  );
}
