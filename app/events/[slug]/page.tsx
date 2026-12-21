import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Kuttan } from "@/components/brand/Kuttan";
import { LogoLink } from "@/components/brand/Logo";
import { SiteFooter } from "@/components/brand/SiteFooter";
import { Countdown } from "@/components/events/Countdown";
import { HeroSky } from "@/components/events/HeroSky";
import { PlanExplorer } from "@/components/events/PlanExplorer";
import { HillEdge } from "@/components/scenery/HillEdge";
import { ChecklistCard } from "@/components/trip/ChecklistCard";
import { ListCard } from "@/components/trip/BeforeYouGo";
import { pdfAttrs, PDF_LABEL } from "@/components/trip/PdfLink";
import { ShareRow } from "@/components/trip/Share";
import { Icon } from "@/components/ui/Icon";
import { Ml } from "@/components/ui/Ml";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getEvent, publishedEvents } from "@/lib/events";
import { eventMap } from "@/lib/geo";
import { pdfInfo } from "@/lib/pdf";
import { siteUrl } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return publishedEvents().map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: PageProps<"/events/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const g = getEvent(slug);
  if (!g) return {};
  return {
    title: g.title,
    description: g.hook,
    alternates: { canonical: `/events/${g.slug}` },
    openGraph: { title: g.title, description: g.hook, url: `/events/${g.slug}`, type: "article" },
    twitter: { card: "summary_large_image", title: g.title, description: g.hook },
  };
}

/** Said near the top and again by the disclaimer, so nobody reads the guide as an ad. */
const NOT_AFFILIATED = "Not a promotion. Kuttante Koode isn't affiliated with any of these events, organisers or ticketing sites, and isn't paid to list them.";

// Faint names on the map so the shape reads as Kerala at a glance.
const MARKS = [
  { lon: 75.15, lat: 10.0, text: "ARABIAN SEA", rotate: -62 },
  { lon: 76.35, lat: 12.62, text: "KARNATAKA" },
  { lon: 77.25, lat: 10.95, text: "TAMIL NADU", rotate: -90 },
];

export default async function EventPage({ params }: PageProps<"/events/[slug]">) {
  const { slug } = await params;
  const g = getEvent(slug);
  if (!g) notFound();
  const path = `/events/${g.slug}`;
  const shareUrl = new URL(path, siteUrl()).toString();
  const pdf = pdfInfo(g.pdf);
  const geo = eventMap(g.bounds, g.home, [...g.places, ...MARKS]);
  const map = { ...geo, pins: geo.pins.slice(0, g.places.length) };
  const marks = MARKS.map((m, i) => ({ ...geo.pins[g.places.length + i], text: m.text, rotate: m.rotate }));
  const year = g.titleLines[1];

  const intro = (
    <header className="hero-copy pt-7 md:pt-10">
      <p className="inline-block -rotate-2 rounded-md bg-sun px-3 py-1 whitespace-nowrap text-ink">
        <Ml className="font-poster-ml text-lg">{g.stampMl}</Ml>
        <span className="sr-only"> ({g.stamp})</span>
      </p>
      <h1 className="mt-5 font-poster text-[clamp(3.6rem,19vw,6rem)] text-paper">
        <span className="block">{g.titleLines[0]}</span>
        <span className="year-glow block text-sun">{year}</span>
        <span className="block">{g.titleLines[2]}</span>
      </h1>
      <p className="mt-5 max-w-[36ch] text-lg leading-snug font-semibold text-paper sm:text-xl">{g.hook}</p>
      <Ml className="mt-1.5 block text-lg font-bold text-paper/85">{g.hookMl}</Ml>
      <div className="mt-7">
        <Countdown to={g.countdownTo} endsAt={g.endsAt} label={year} />
      </div>
      <p className="mt-6 max-w-[44ch] text-sm leading-snug font-semibold text-paper/80">{NOT_AFFILIATED}</p>
      <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-semibold text-paper/75">
        <span>Checked on {g.checked}</span>
        {pdf && (
          <a {...pdfAttrs(pdf, "event hero", g.slug)} className="inline-flex min-h-11 items-center gap-1.5 font-bold text-paper underline decoration-sun decoration-2 underline-offset-4 hover:text-sun">
            <Icon name="download" size={17} /> {PDF_LABEL}
            {pdf.size && <span className="font-semibold text-paper/70 no-underline">· {pdf.size}</span>}
          </a>
        )}
      </p>
    </header>
  );

  return (
    <>
      <div className="grain on-dark relative pb-20 text-paper" style={{ background: "linear-gradient(180deg, #0b1636 0%, #161a44 45%, #241d4f 100%)" }}>
        <Reveal kind="loop">
          <HeroSky />
        </Reveal>
        <div className="relative z-[2] mx-auto flex max-w-6xl items-center justify-between px-4 pt-3 sm:px-6">
          <LogoLink tone="light" />
          <Link
            href="/#trips"
            scroll={false}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-paper py-1 pr-4 pl-3 text-sm font-extrabold text-ink shadow-[0_8px_18px_-8px_rgb(0_0_0/0.5)] transition-transform duration-200 ease-[var(--ease-out-expo)] hover:-translate-y-0.5 active:scale-[0.97]"
          >
            <Icon name="back" size={16} /> All trips
          </Link>
        </div>
        <div className="relative z-[2]">
          <PlanExplorer
            intro={intro}
            places={g.places}
            filters={g.filters}
            map={map}
            marks={marks}
            countdownTo={g.countdownTo}
            endsAt={g.endsAt}
            pricesNote={g.pricesNote}
          />
        </div>
        <HillEdge />
      </div>

      <main className="mx-auto flex max-w-3xl flex-col gap-16 px-5 pt-14 sm:px-6">
        <section aria-labelledby="before">
          <SectionHeading id="before" en="Before you go" ml="പോകും മുമ്പ്" />
          <div className="grid gap-4 md:grid-cols-2">
            <ListCard icon="ticket" title="Book & confirm" items={g.beforeYouGo.book} tint="bg-sun text-ink" />
            <ListCard icon="shield" title="Stay safe" items={g.beforeYouGo.safety} tint="bg-red-deep text-white" />
            <div className="grain on-dark rounded-[28px] bg-ink p-5 text-paper md:col-span-2">
              <h3 className="mb-1 flex items-center gap-2.5 text-xl font-extrabold">
                <span className="grid size-10 place-items-center rounded-full bg-sun text-ink" aria-hidden="true">
                  <Icon name="bag" size={20} />
                </span>
                Carry
              </h3>
              <ChecklistCard items={g.beforeYouGo.carry} storageKey={`kk:carry:${g.slug}`} />
            </div>
          </div>
        </section>

        <section aria-labelledby="endcard" className="grain on-dark relative overflow-hidden rounded-[32px] text-paper" style={{ background: "linear-gradient(160deg, #161a44 0%, #241d4f 100%)" }}>
          <Kuttan className="pointer-events-none absolute right-1 bottom-0 h-48 w-auto sm:right-8 sm:h-56" />
          <div className="relative z-[2] px-5 pt-7 pb-52 sm:px-8 sm:pb-10 sm:pr-56">
            <h2 id="endcard" className="max-w-[16ch] font-poster text-[clamp(2.4rem,11vw,3.8rem)]">
              {g.shareLine}
            </h2>
            <Ml className="mt-3 mb-6 block max-w-[34ch] text-lg leading-snug font-bold text-paper/90">{g.shareLineMl}</Ml>
            <ShareRow title={g.title} text={`${g.title}: ${g.hook}`} path={path} fallbackUrl={shareUrl} pdf={pdf} trip={g.slug} />
          </div>
        </section>

        <div className="text-[0.8125rem] leading-relaxed text-ink-soft">
          <p className="font-bold text-ink">{NOT_AFFILIATED}</p>
          <p className="mt-1.5">{g.disclaimer}</p>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
