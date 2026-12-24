import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Kuttan } from "@/components/brand/Kuttan";
import { SiteHeader } from "@/components/brand/SiteHeader";
import { SiteFooter } from "@/components/brand/SiteFooter";
import { HillEdge } from "@/components/scenery/HillEdge";
import { HeightChart } from "@/components/treks/HeightChart";
import { KeralaTrekMap } from "@/components/treks/Maps";
import { MistyHills } from "@/components/treks/MistyHills";
import { Certainty, Level, TrekCard } from "@/components/treks/TrekBits";
import { Icon } from "@/components/ui/Icon";
import { Ml } from "@/components/ui/Ml";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { eventMap } from "@/lib/geo";
import { publishedTreks, trekHref } from "@/lib/treks";

export const metadata: Metadata = {
  title: "Treks",
  description: "Kuttante Koode trek plans from the videos: permits, fees, seasons, day plans and how to book.",
  alternates: { canonical: "/treks" },
};

// Kerala, framed the same way as the New Year map
const KERALA: [[number, number], [number, number]] = [[74.72, 8.1], [77.62, 12.86]];

export default function Treks() {
  const treks = publishedTreks();
  const [featured, ...rest] = treks;
  const inKerala = treks.filter((t) => t.pin);
  const map = eventMap(KERALA, "Kerala", inKerala);
  const pins = inKerala.map((t) => ({ href: trekHref(t), label: t.pin!, heightM: t.heightM, side: t.labelSide }));
  const peaks = treks.map((t) => ({ slug: t.slug, href: trekHref(t), name: t.name, nameMl: t.nameMl, heightM: t.heightM, outside: !t.pin }));

  return (
    <>
      <div className="grain on-dark relative overflow-hidden pb-24 text-paper" style={{ background: "linear-gradient(180deg, #2f6f8f 0%, #5f9bb5 48%, #b9d3dc 100%)" }}>
        <Reveal kind="loop">
          <MistyHills />
        </Reveal>
        <div className="absolute inset-x-0 top-0 h-[68%] bg-[linear-gradient(180deg,rgb(16_48_63/0.68)_0%,rgb(16_48_63/0.66)_72%,rgb(16_48_63/0)_100%)]" aria-hidden="true" />
        <div className="relative z-[2]">
          <SiteHeader tone="light" />
        </div>
        <header className="hero-copy relative z-[2] [text-shadow:0_1px_12px_rgb(20_50_70/0.55)] mx-auto max-w-5xl px-5 pt-10 pb-40 sm:px-6 sm:pt-16 sm:pb-56">
          <p className="inline-block -rotate-2 rounded-md bg-sun px-3 py-1 text-ink">
            <Ml className="font-poster-ml text-lg">കാല് റെഡി ആക്കിക്കോ</Ml>
            <span className="sr-only"> (Get your legs ready)</span>
          </p>
          <h1 className="mt-5 font-poster text-[clamp(4rem,22vw,8rem)] leading-[0.9] [text-shadow:0_4px_0_#165e3f]">Treks</h1>
          <Ml className="mt-2 block text-2xl font-extrabold">ട്രെക്കിംഗ്</Ml>
          <p className="mt-4 max-w-[40ch] text-lg leading-snug font-semibold sm:text-xl">
            Trek plans from our videos: how high, how long, what the pass costs and how to book it.
          </p>
        </header>
        <HillEdge />
      </div>

      <main id="main" className="mx-auto max-w-5xl px-5 sm:px-6">
        {featured && featured.guide && (
          <section aria-labelledby="featured" className="relative z-[3] -mt-16">
            <Link
              href={trekHref(featured)}
              className="group grain on-dark relative block overflow-hidden rounded-[32px] bg-ink text-paper shadow-[0_30px_60px_-30px_rgb(29_27_24/0.7)]"
            >
              <div className="relative z-[2] grid grid-cols-[minmax(0,1fr)] gap-6 p-6 sm:p-8 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:items-end">
                <div>
                  <p className="text-sm font-extrabold tracking-wide text-sun uppercase">Full guide · government permit</p>
                  <h2 id="featured" className="mt-2 font-poster text-[clamp(1.4rem,7.6vw,3.4rem)] leading-[0.9] break-words md:text-[clamp(2rem,4.4vw,3.2rem)]">
                    {featured.name}
                  </h2>
                  <Ml className="mt-2 block text-xl font-bold text-paper/90">{featured.hookMl}</Ml>
                  <p className="mt-3 max-w-[46ch] leading-snug text-paper/85">{featured.hook}</p>
                  <span className="mt-5 inline-flex min-h-12 items-center gap-2 rounded-full bg-sun px-5 font-extrabold text-ink transition-transform group-hover:-translate-y-0.5">
                    Read the 2027 guide <Icon name="arrow" size={18} />
                  </span>
                </div>
                <dl className="grid grid-cols-2 gap-3 text-sm">
                  {[
                    ["Height", `${featured.heightM.toLocaleString("en-IN")} m`],
                    ["Distance", featured.distance],
                    ["Length", featured.length],
                    ["Season", featured.seasonShort ?? featured.season],
                  ].map(([k, v], i) => (
                    <div key={k} className="pop rounded-2xl bg-paper/10 p-3" style={{ "--d": i } as CSSProperties}>
                      <dt className="font-bold text-paper/70">{k}</dt>
                      <dd className="text-base font-extrabold">{v}</dd>
                    </div>
                  ))}
                  <div className="col-span-2 rounded-2xl bg-paper/10 p-3">
                    <dt className="font-bold text-paper/70">Pass</dt>
                    <dd className="flex flex-wrap items-center gap-2 text-base font-extrabold">
                      {featured.fee.text}
                      <Certainty status={featured.fee.status} tone="light" />
                    </dd>
                  </div>
                  <div className="col-span-2 rounded-2xl bg-paper/10 p-3">
                    <dt className="font-bold text-paper/70">Level</dt>
                    <dd className="text-base font-extrabold">
                      <Level level={featured.level} tone="light" />
                    </dd>
                  </div>
                </dl>
              </div>
            </Link>
          </section>
        )}

        {peaks.length > 1 && (
          <section aria-labelledby="how-high" className="mt-16">
            <SectionHeading id="how-high" en="How high?" ml="എത്ര ഉയരം?" />
            <p className="-mt-2 mb-5 max-w-[52ch] leading-snug text-ink-soft">Every trek on the same scale. Tap a peak to open it.</p>
            <HeightChart peaks={peaks} />
          </section>
        )}

        <section aria-labelledby="all-treks" className="mt-16">
          <SectionHeading id="all-treks" en={rest.length ? "All treks" : "Where it is"} ml={rest.length ? "എല്ലാ ട്രെക്കുകളും" : "എവിടെയാണ്"} />
          <div className={rest.length ? "grid gap-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:items-start" : "max-w-md"}>
            <div className="rounded-[28px] bg-paper p-4 shadow-[0_18px_40px_-30px_rgb(29_27_24/0.5)] md:sticky md:top-4">
              <h3 className="px-1 text-lg font-extrabold">In Kerala</h3>
              <KeralaTrekMap map={map} pins={pins} />
              <p className="px-1 text-xs font-semibold text-ink-soft">Pins are approximate.</p>
            </div>
            {rest.length > 0 && (
              <ul className="grid gap-4">
                {rest.map((t) => (
                  <li key={t.slug}>
                    <TrekCard t={t} href={trekHref(t)} />
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        <div className="mt-14 flex items-center gap-4 rounded-[28px] bg-tip p-5 sm:gap-6 sm:p-6">
          <Kuttan pose="idle" className="h-24 w-auto shrink-0 sm:h-28" />
          <p className="leading-snug">
            <strong className="mb-1.5 block font-poster text-2xl">Fees here are a starting point</strong>
            Forest departments change fees, slots and rules without much notice, and many guides online disagree. Where we couldn&apos;t confirm a figure, it says
            so. Call the forest office before you set out.
          </p>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
