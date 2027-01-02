import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Kuttan } from "@/components/brand/Kuttan";
import { SiteFooter } from "@/components/brand/SiteFooter";
import { SiteHeader } from "@/components/brand/SiteHeader";
import { JsonLd } from "@/components/info/JsonLd";
import { HolidayBus } from "@/components/holidays/HolidayBus";
import { MARK } from "@/components/holidays/marks";
import { BreakStatus, NextBreak } from "@/components/holidays/NextBreak";
import { CalendarKey, YearCalendar } from "@/components/holidays/YearCalendar";
import { pdfAttrs } from "@/components/trip/PdfLink";
import { ShareRow } from "@/components/trip/Share";
import { Icon } from "@/components/ui/Icon";
import { Ml } from "@/components/ui/Ml";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { summarise } from "@/lib/catalog";
import { dayOf, monthShort, rangeLabel, span, WEEKDAYS, weekday } from "@/lib/dates";
import { HOLIDAYS, holidayOn, markOn, TOTALS, type LongBreak } from "@/lib/holidays";
import { pdfInfo } from "@/lib/pdf";
import { siteUrl } from "@/lib/site";
import { ev } from "@/lib/track";
import { publishedTrips } from "@/lib/trips";

const PATH = "/holidays";
const TITLE = `${HOLIDAYS.year} Holidays in Kerala: List and Long Weekends`;
const DESCRIPTION = `Kerala public holidays ${HOLIDAYS.year} with dates and days: Vishu, Onam, Deepavali and more. See every long weekend, which day to take leave, and a free PDF calendar.`;
/** What friends see when the page is shared. */
const HOOK = `Take ${TOTALS.leaves} days of leave and get ${TOTALS.days} days of travel. Every ${HOLIDAYS.year} long weekend in Kerala, and which day to take off.`;
const PDF_TEXT = "Save the calendar (PDF)";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: HOOK, url: PATH, type: "article" },
  twitter: { card: "summary_large_image", title: TITLE, description: HOOK },
};

const spans = HOLIDAYS.breaks.map(({ start, end, name }) => ({ start, end, name }));
const dayName = (iso: string) => `${WEEKDAYS[weekday(iso)]}, ${monthShort(iso)} ${dayOf(iso)}`;

const dateOf = (name: string) => HOLIDAYS.holidays.find((h) => h.name === name)!.date;
const onam = HOLIDAYS.breaks.find((b) => b.name === "Onam")!;
const noLeave = HOLIDAYS.breaks.filter((b) => !b.leave.length);

/** The questions people type into a search box, answered from the same data as the calendar. */
const QUESTIONS = [
  { q: `When is Onam in ${HOLIDAYS.year}?`, a: `Thiruvonam is on ${dayName(dateOf("Thiruvonam"))}. The Onam holidays run ${rangeLabel(onam.start, onam.end)}, including Sree Narayana Guru Jayanthi.` },
  { q: `When is Vishu in ${HOLIDAYS.year}?`, a: `${dayName(dateOf("Vishu"))}, the day after Ambedkar Jayanthi.` },
  { q: `When is Deepavali in ${HOLIDAYS.year}?`, a: `${dayName(dateOf("Deepavali"))} on the Kerala Government list.` },
  { q: `Which ${HOLIDAYS.year} long weekends need no leave?`, a: `${noLeave.map((b) => `${rangeLabel(b.start, b.end)} (${b.name})`).join(", ")}, if you have Saturdays and Sundays off.` },
];

/** The break day by day: why each one is off, and the one to ask for. */
function DayStrip({ b }: { b: LongBreak }) {
  const days = span(b.start, b.extra?.end ?? b.end);
  return (
    <ol className="grid max-w-md grid-cols-5 gap-1.5">
      {days.map((iso) => {
        const mark = markOn(iso)!;
        const isLeave = mark === "leave" || mark === "extra";
        return (
          <li key={iso} className={`flex min-h-20 flex-col items-center justify-center rounded-xl px-0.5 py-2 text-center ${MARK[mark].cell}`}>
            <span className="text-xs font-bold">{WEEKDAYS[weekday(iso)].slice(0, 3)}</span>
            <span className="tabular font-poster text-3xl">{dayOf(iso)}</span>
            <span className="mt-1 text-xs leading-tight font-bold">{isLeave ? "Leave" : holidayOn(iso) ? "Holiday" : "Weekend"}</span>
          </li>
        );
      })}
    </ol>
  );
}

export default function Holidays() {
  const pdf = pdfInfo(HOLIDAYS.pdf);
  const trips = new Map(publishedTrips().map((t) => [t.slug, summarise(t)]));
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: TITLE,
          description: DESCRIPTION,
          url: new URL(PATH, siteUrl()).toString(),
          inLanguage: "en-IN",
          about: `Public holidays in Kerala, India, ${HOLIDAYS.year}`,
          mainEntity: {
            "@type": "ItemList",
            name: `Kerala public holidays ${HOLIDAYS.year}`,
            numberOfItems: HOLIDAYS.holidays.length,
            itemListElement: HOLIDAYS.holidays.map((h, i) => ({ "@type": "ListItem", position: i + 1, name: `${h.name}: ${dayName(h.date)}, ${HOLIDAYS.year}` })),
          },
        }}
      />
      <div className="grain on-dark relative overflow-hidden text-paper" style={{ background: "linear-gradient(180deg, #1f1a4d 0%, #5a3166 52%, #c9604a 84%, #f2a33a 100%)" }}>
        <svg viewBox="0 0 1200 420" preserveAspectRatio="xMidYMax slice" className="absolute inset-x-0 bottom-0 h-[420px] w-full" aria-hidden="true">
          <g className="hero-sun" style={{ transformBox: "fill-box", transformOrigin: "center" }}>
            <circle cx="760" cy="200" r="74" fill="#ffe9a8" />
          </g>
          <path className="hero-ridge" style={{ "--d": 0 } as CSSProperties} d="M0 270C140 190 240 250 350 210S560 120 660 210 880 260 980 190 1120 180 1200 230V420H0Z" fill="#7b3f68" />
          <path className="hero-ridge" style={{ "--d": 1 } as CSSProperties} d="M0 320C160 260 300 310 440 280S700 250 820 300 1080 270 1200 300V420H0Z" fill="#46295c" />
          <path className="hero-ridge" style={{ "--d": 2 } as CSSProperties} d="M0 366C200 330 380 360 560 344S940 356 1200 340V420H0Z" fill="#2a2048" />
        </svg>
        <div className="relative z-[2]">
          <SiteHeader tone="light" />
          <header className="hero-copy mx-auto max-w-5xl px-5 pt-10 pb-64 sm:px-6 sm:pt-14 md:pb-60">
            <h1 className="font-poster text-[clamp(3.4rem,17vw,6rem)]">
              <span className="block text-sun">{HOLIDAYS.year}</span>{" "}
              <span className="block">Holidays</span>
            </h1>
            <Ml className="mt-3 block font-poster-ml text-2xl">
              {TOTALS.leaves} leave എടുത്താൽ {TOTALS.days}&nbsp;ദിവസം യാത്ര!
            </Ml>
            <p className="mt-3 max-w-[40ch] text-lg leading-snug font-semibold sm:text-xl">
              <NextBreak breaks={spans} fallback="Every public holiday and long weekend in Kerala, and which day to take off." />
            </p>
            {pdf && (
              <a {...pdfAttrs(pdf, "holidays hero", "holidays")} className="mt-5 inline-flex min-h-12 items-center gap-1.5 rounded-full bg-sun px-5 font-extrabold whitespace-nowrap text-ink transition-transform hover:-translate-y-0.5 active:scale-[0.97]">
                <Icon name="download" size={18} /> {PDF_TEXT}
                {pdf.size && <span className="font-semibold">· {pdf.size}</span>}
              </a>
            )}
          </header>
        </div>
        <Reveal kind="loop" className="absolute inset-x-0 bottom-0 z-[2]">
          <div className="mx-auto max-w-5xl px-5 sm:px-6">
            <HolidayBus className="bus-arrive relative z-[1] -mb-5 ml-auto h-44 w-auto sm:h-52" />
          </div>
          <div className="relative h-12 bg-[#33373b]" aria-hidden="true">
            <div className="road-dashes absolute inset-x-0 top-6 h-1.5" />
          </div>
        </Reveal>
      </div>

      <main id="main" className="mx-auto max-w-5xl px-5 pt-14 sm:px-6">
        <section aria-labelledby="long-weekends">
          <SectionHeading id="long-weekends" en={`Long weekends ${HOLIDAYS.year}`} ml="ഏത് ദിവസം leave എടുക്കണം?" />
          <p className="-mt-2 max-w-[58ch] leading-snug text-ink-soft">
            Counted with both Saturday and Sunday off. If you work Saturdays, you&apos;ll need leave for those too.
          </p>
          <ul className="mt-4">
            {HOLIDAYS.breaks.map((b) => {
              const days = span(b.start, b.end).length;
              return (
                <li key={b.start} className="grid gap-x-10 gap-y-5 border-t-2 border-line py-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
                  <div>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                      <h3 className="font-poster text-[clamp(2.2rem,10vw,3rem)]">{rangeLabel(b.start, b.end)}</h3>
                      <BreakStatus breaks={spans} start={b.start} />
                    </div>
                    <p className="mt-1.5 text-lg font-bold">
                      {b.name} <Ml className="text-green-deep">{b.nameMl}</Ml>
                    </p>
                    <p className="mt-2 leading-snug">
                      <strong>{days} days off.</strong> {b.leave.length ? `Take leave on ${b.leave.map(dayName).join(" and ")}.` : "No leave needed."}
                    </p>
                    {b.extra && (
                      <p className="mt-2 max-w-[46ch] leading-snug">
                        <strong>Want {span(b.start, b.extra.end).length} days?</strong> Also take leave on {b.extra.leave.map(dayName).join(" and ")}.
                      </p>
                    )}
                    {b.note && (
                      <p className="mt-2 flex max-w-[46ch] gap-2 text-[0.9375rem] leading-snug text-ink-soft">
                        <Icon name="warning" size={18} className="mt-0.5 shrink-0" /> {b.note}
                      </p>
                    )}
                  </div>
                  <div>
                    <DayStrip b={b} />
                    <p className="mt-4 text-sm font-bold text-ink-soft">Plans that fit</p>
                    <ul className="flex flex-wrap gap-x-5">
                      {b.trips.map((slug) => {
                        const t = trips.get(slug);
                        return t ? (
                          <li key={slug}>
                            <Link href={`/${slug}`} {...ev("Holiday trip", { trip: slug, break: b.start })} className="inline-flex min-h-11 items-center gap-1.5 font-bold text-green-deep hover:text-green">
                              {t.name}
                              <span className="font-semibold text-ink-soft">{t.when.split(" · ")[0]}</span>
                            </Link>
                          </li>
                        ) : null;
                      })}
                    </ul>
                  </div>
                </li>
              );
            })}
          </ul>
          <p className="border-t-2 border-line pt-4 text-sm leading-snug text-ink-soft">
            Our plans list prices and timings from when they were written. Check both again for your dates, and book early: these weekends fill up.
          </p>
        </section>

        <section aria-labelledby="calendar" className="mt-20">
          <SectionHeading id="calendar" en={`Kerala public holidays ${HOLIDAYS.year}`} ml={`അവധി പട്ടിക ${HOLIDAYS.year}`} />
          <CalendarKey />
          <div className="mt-8">
            <YearCalendar />
          </div>
          <div className="mt-10 max-w-[68ch] rounded-[28px] bg-tip p-5 leading-snug sm:p-6">
            <h3 className="text-xl font-extrabold">Check with your office first</h3>
            <p className="mt-2">
              Dates follow the Kerala Government holiday list for {HOLIDAYS.year}, {HOLIDAYS.order}. Private offices, banks and schools may follow a different one.
            </p>
            <p className="mt-2">* These depend on the moon sighting and can move by a day.</p>
          </div>
        </section>

        <section aria-labelledby="questions" className="mt-20">
          <SectionHeading id="questions" en="Quick answers" ml="ഓണം എന്നാ?" />
          <dl className="grid gap-x-10 gap-y-6 md:grid-cols-2">
            {QUESTIONS.map(({ q, a }) => (
              <div key={q}>
                <dt className="text-lg leading-snug font-extrabold">{q}</dt>
                <dd className="mt-1 max-w-[52ch] leading-snug">{a}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="endcard" className="grain on-dark relative mt-20 overflow-hidden rounded-[32px] text-paper" style={{ background: "linear-gradient(160deg, #2a2158 0%, #5a3166 100%)" }}>
          <Kuttan className="pointer-events-none absolute right-1 bottom-0 h-48 w-auto sm:right-8 sm:h-56" />
          <div className="relative z-[2] px-5 pt-7 pb-52 sm:px-8 sm:pr-56 sm:pb-10">
            <h2 id="endcard" className="max-w-[16ch] font-poster text-[clamp(2.4rem,11vw,3.8rem)]">
              Ask for leave before they do
            </h2>
            <Ml className="mt-3 mb-6 block text-lg font-bold text-paper/90">എങ്ങോട്ട്? കൂടെ ആര്?</Ml>
            <ShareRow title={TITLE} text={HOOK} path={PATH} fallbackUrl={new URL(PATH, siteUrl()).toString()} pdf={pdf} pdfLabel={PDF_TEXT} trip="holidays" />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
