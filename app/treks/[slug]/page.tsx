import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { Kuttan } from "@/components/brand/Kuttan";
import { LogoLink } from "@/components/brand/Logo";
import { SiteFooter } from "@/components/brand/SiteFooter";
import { HillEdge } from "@/components/scenery/HillEdge";
import { ClimbSketch } from "@/components/treks/ClimbSketch";
import { TrailMap } from "@/components/treks/Maps";
import { MistyHills } from "@/components/treks/MistyHills";
import { Certainty, Level } from "@/components/treks/TrekBits";
import { ListCard } from "@/components/trip/BeforeYouGo";
import { Callout } from "@/components/trip/Callout";
import { ChecklistCard } from "@/components/trip/ChecklistCard";
import { pdfAttrs, PDF_LABEL } from "@/components/trip/PdfLink";
import { ShareRow } from "@/components/trip/Share";
import { Icon } from "@/components/ui/Icon";
import { Ml } from "@/components/ui/Ml";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { eventMap } from "@/lib/geo";
import { pdfInfo } from "@/lib/pdf";
import { siteUrl } from "@/lib/site";
import type { Trek, TrekGuide } from "@/lib/trekSchema";
import { getTrek, trekPages } from "@/lib/treks";

export const dynamicParams = false;

export function generateStaticParams() {
  return trekPages().map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: PageProps<"/treks/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const t = getTrek(slug);
  if (!t) return {};
  const title = `${t.name} trek`;
  return {
    title,
    description: t.hook,
    alternates: { canonical: `/treks/${t.slug}` },
    openGraph: { title, description: t.hook, url: `/treks/${t.slug}`, type: "article" },
    twitter: { card: "summary_large_image", title, description: t.hook },
  };
}

const card = "rounded-[28px] bg-paper p-5 shadow-[0_18px_40px_-30px_rgb(29_27_24/0.5)] sm:p-6";

function Facts({ facts }: { facts: { k: string; v: string }[] }) {
  return (
    <dl className={`${card} divide-y divide-line !py-1`}>
      {facts.map((f) => (
        <div key={f.k} className="grid gap-1 py-3.5 sm:grid-cols-[11rem_1fr] sm:gap-4">
          <dt className="font-extrabold text-green-deep">{f.k}</dt>
          <dd className="leading-snug">{f.v}</dd>
        </div>
      ))}
    </dl>
  );
}

export default async function TrekPage({ params }: PageProps<"/treks/[slug]">) {
  const { slug } = await params;
  const t = getTrek(slug);
  if (!t) notFound();
  const path = `/treks/${t.slug}`;
  const shareUrl = new URL(path, siteUrl()).toString();
  const g = t.guide;
  const pdf = pdfInfo(g?.pdf);

  return (
    <>
      <div className="grain on-dark relative overflow-hidden pb-20 text-paper" style={{ background: "linear-gradient(180deg, #2f6f8f 0%, #5f9bb5 50%, #b9d3dc 100%)" }}>
        <Reveal kind="loop">
          <MistyHills statue={t.slug === "agasthyarkoodam"} />
        </Reveal>
        <div className="absolute inset-x-0 top-0 h-[84%] bg-[linear-gradient(180deg,rgb(16_48_63/0.68)_0%,rgb(16_48_63/0.66)_78%,rgb(16_48_63/0)_100%)]" aria-hidden="true" />
        <div className="relative z-[2] mx-auto flex max-w-5xl items-center justify-between px-4 pt-3 sm:px-6">
          <LogoLink tone="light" />
          <Link
            href="/treks"
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-paper py-1 pr-4 pl-3 text-sm font-extrabold text-ink shadow-[0_8px_18px_-8px_rgb(0_0_0/0.5)] transition-transform duration-200 ease-[var(--ease-out-expo)] hover:-translate-y-0.5 active:scale-[0.97]"
          >
            <Icon name="back" size={16} /> All treks
          </Link>
        </div>
        <header className="hero-copy relative z-[2] [text-shadow:0_1px_12px_rgb(20_50_70/0.55)] mx-auto max-w-5xl px-5 pt-8 pb-44 sm:px-6 sm:pt-12 sm:pb-64">
          {g && (
            <p className="inline-block -rotate-2 rounded-md bg-sun px-3 py-1 text-sm font-extrabold tracking-wide text-ink uppercase">{g.badge}</p>
          )}
          <h1 className={`mt-4 font-poster leading-[0.9] break-words [text-shadow:0_4px_0_#165e3f] ${t.name.length > 11 ? "text-[clamp(1.7rem,9vw,6rem)]" : "text-[clamp(3.2rem,15vw,6.5rem)]"}`}>{t.name}</h1>
          <Ml className="mt-2 block text-xl font-extrabold text-sun sm:text-2xl">{t.hookMl}</Ml>
          <p className="mt-3 max-w-[44ch] text-lg leading-snug font-semibold">{t.hook}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {[`${t.heightM.toLocaleString("en-IN")} m`, t.length, t.distance, t.fee.text].map((s, i) => (
              <li key={s} className="pop rounded-full bg-paper px-3.5 py-1.5 text-[0.9375rem] font-bold text-ink shadow-[0_6px_14px_-6px_rgb(29_27_24/0.45)]" style={{ "--d": i } as CSSProperties}>
                {s}
              </li>
            ))}
          </ul>
          <p className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-semibold text-paper/90">
            <span>Checked on {t.checked}</span>
            {pdf && (
              <a {...pdfAttrs(pdf, "trek hero", t.slug)} className="inline-flex min-h-11 items-center gap-1.5 font-bold underline decoration-sun decoration-2 underline-offset-4 hover:text-sun">
                <Icon name="download" size={17} /> {PDF_LABEL}
                {pdf.size && <span className="font-semibold text-paper/75 no-underline">· {pdf.size}</span>}
              </a>
            )}
          </p>
        </header>
        <HillEdge />
      </div>

      <main id="main" className="mx-auto flex max-w-3xl flex-col gap-16 px-5 pt-10 sm:px-6">
        {g && (
          <div className="flex gap-3 rounded-2xl bg-warn px-4 py-3.5">
            <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-full bg-red-deep text-white" aria-hidden="true">
              <Icon name="warning" size={17} />
            </span>
            <p className="leading-snug">
              <strong>Read this first.</strong> {g.notice}
            </p>
          </div>
        )}

        <section aria-labelledby="glance">
          <SectionHeading id="glance" en="At a glance" ml="ഒറ്റനോട്ടത്തിൽ" />
          <div className="mb-4 flex flex-wrap gap-x-6 gap-y-2 font-semibold">
            <span className="flex items-center gap-1.5">
              <Icon name="pin" size={17} /> {t.region}
            </span>
            <Level level={t.level} />
            <span className="flex items-center gap-1.5">
              <Icon name="season" size={17} /> {t.season}
            </span>
          </div>
          <Facts facts={[...t.facts, { k: "How to book", v: t.booking }]} />
          {!g && (
            <p className="mt-3 flex flex-wrap items-center gap-2 text-sm font-semibold text-ink-soft">
              Fee: {t.fee.text} <Certainty status={t.fee.status} />
            </p>
          )}
        </section>

        {g ? <FullGuide t={t} g={g} /> : t.tips.length > 0 && (
          <section aria-labelledby="tips" className="flex flex-col gap-3">
            <SectionHeading id="tips" en="Good to know" ml="അറിഞ്ഞിരിക്കാൻ" />
            {t.tips.map((tip) => (
              <Callout key={tip.text} kind={tip.kind}>
                {tip.text}
              </Callout>
            ))}
          </section>
        )}

        {t.sources.length > 0 && (
          <section aria-labelledby="sources">
            <h2 id="sources" className="mb-3 text-xl font-extrabold">Where these facts come from</h2>
            <ul className="flex flex-col gap-2 text-[0.9375rem]">
              {t.sources.map((s) => (
                <li key={s.url}>
                  <a href={s.url} rel="noopener" target="_blank" className="font-semibold text-green-deep underline decoration-1 underline-offset-4 hover:decoration-2">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
            {pdf && <p className="mt-2 text-sm text-ink-soft">The PDF lists every source, with dates.</p>}
          </section>
        )}

        <section aria-labelledby="endcard" className="grain on-dark relative overflow-hidden rounded-[32px] bg-green-deep text-paper">
          <Kuttan className="pointer-events-none absolute right-1 bottom-0 h-48 w-auto sm:right-8 sm:h-56" />
          <div className="relative z-[2] px-5 pt-7 pb-52 sm:px-8 sm:pb-10 sm:pr-56">
            <h2 id="endcard" className="max-w-[16ch] font-poster text-[clamp(2.4rem,11vw,3.8rem)]">
              Who&apos;s climbing with you?
            </h2>
            <Ml className="mt-3 mb-6 block max-w-[34ch] text-lg leading-snug font-bold text-paper/90">കൂടെ കയറേണ്ട friend-ന് അയച്ചുകൊടുക്ക്!</Ml>
            <ShareRow title={`${t.name} trek`} text={`${t.name}: ${t.hook}`} path={path} fallbackUrl={shareUrl} pdf={pdf} trip={t.slug} />
          </div>
        </section>

        <p className="text-[0.8125rem] leading-relaxed text-ink-soft">
          <strong className="text-ink">Disclaimer: </strong>
          {t.disclaimer}
        </p>
      </main>
      <SiteFooter />
    </>
  );
}

function FullGuide({ t, g }: { t: Trek; g: TrekGuide }) {
  const { stops, marks: names } = g.route;
  const geo = eventMap(g.route.bounds, "Kerala", [...stops, ...names], 520);
  const map = { ...geo, pins: geo.pins.slice(0, stops.length) };
  const marks = names.map((m, i) => ({ ...geo.pins[stops.length + i], text: m.text }));
  return (
    <>
      <section aria-labelledby="book">
        <SectionHeading id="book" en="How to book" ml="ബുക്ക് ചെയ്യാൻ" />
        <ol className={`${card} flex flex-col gap-4`}>
          {g.bookSteps.map((s, i) => (
            <li key={s.text} className="flex gap-3.5">
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-ink font-extrabold text-sun tabular-nums">{i + 1}</span>
              <p className="leading-snug">
                <span className={`mr-2 inline-block rounded-full px-2 py-0.5 text-xs font-extrabold tracking-wide uppercase ${s.when === "Now" ? "bg-red-deep text-white" : "bg-tip text-ink"}`}>{s.when}</span>
                {s.text}
              </p>
            </li>
          ))}
        </ol>
        <div className="mt-3">
          <Callout kind="warning">{g.bookNote}</Callout>
        </div>
      </section>

      {g.stays && (
        <section aria-labelledby="stays">
          <SectionHeading id="stays" en="Where to sleep" ml="താമസം" />
          <ul className={`${card} !p-0 divide-y divide-line overflow-hidden`}>
            {g.stays.options.map((s) => (
              <li key={s.name} className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-1 px-5 py-4">
                <span className="font-extrabold">{s.name}</span>
                <span className="text-right font-extrabold tabular-nums">{s.rate}</span>
                <span className="col-span-2 text-[0.9375rem] leading-snug text-ink-soft">{s.where}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm leading-snug text-ink-soft">{g.stays.note}</p>
        </section>
      )}

      <section aria-labelledby="route">
        <SectionHeading id="route" en="The route" ml="വഴി" />
        <TrailMap map={map} stops={g.route.stops} marks={marks} />
        <p className="mt-2 text-sm text-ink-soft">{g.route.note}</p>
      </section>

      <section aria-labelledby="days">
        <SectionHeading id="days" en="Day by day" ml="ഓരോ ദിവസവും" />
        <div className="mb-4">
          <ClimbSketch days={g.days} summit={`${t.name}, ${t.heightM.toLocaleString("en-IN")} m`} />
        </div>
        <ol className="flex flex-col gap-4">
          {g.dayBefore && (
            <li className={`${card} flex gap-4`}>
              <DayBadge n={0} />
              <div className="min-w-0 flex-1">
                <h3 className="text-xl font-extrabold">{g.dayBefore.title}</h3>
                <Bullets items={g.dayBefore.points} />
              </div>
            </li>
          )}
          {g.days.map((d) => (
            <li key={d.day} className={`${card} flex gap-4`}>
              <DayBadge n={d.day} />
              <div className="min-w-0 flex-1">
                <h3 className="text-xl font-extrabold">{d.title}</h3>
                <Bullets items={d.points} />
                {d.note && (
                  <div className="mt-3">
                    <Callout kind="tip">{d.note}</Callout>
                  </div>
                )}
                {d.night && (
                  <p className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-green px-3 py-1 text-sm font-extrabold text-white">
                    <Icon name="moon" size={15} /> Night: {d.night}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="docs">
        <SectionHeading id="docs" en="Documents to carry" ml="കയ്യിൽ വേണ്ട രേഖകൾ" />
        <div className="grain on-dark rounded-[28px] bg-ink p-5 text-paper">
          <ChecklistCard items={g.documents} storageKey={`kk:docs:${t.slug}`} />
        </div>
        <div className="mt-3">
          <Callout kind="warning">{g.documentsNote}</Callout>
        </div>
      </section>

      <section aria-labelledby="reach">
        <SectionHeading id="reach" en="Getting to the start" ml="തുടക്കത്തിലേക്ക്" />
        <div className="grid gap-4 md:grid-cols-2">
          {g.reach.map((r, i) => (
            <ListCard key={r.title} icon={r.icon ?? (i === 0 ? "car" : "bus")} title={r.title} items={r.points} tint={i === 0 ? "bg-sun text-ink" : "bg-green text-white"} />
          ))}
        </div>
      </section>

      <section aria-labelledby="cost">
        <SectionHeading id="cost" en="Cost per person" ml="ഒരാൾക്ക് ചെലവ്" />
        <div className={`${card} !p-0 overflow-hidden`}>
          <ul className="divide-y divide-line">
            {g.costs.map((c) => (
              <li key={c.item} className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-1 px-5 py-4">
                <span className="font-extrabold">{c.item}</span>
                <span className="text-right font-extrabold tabular-nums">{c.amount}</span>
                <span className="col-span-2 text-[0.9375rem] leading-snug text-ink-soft">
                  {c.what} <Certainty status={c.status} />
                </span>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-3 text-sm leading-snug text-ink-soft">{g.costsNote}</p>
      </section>

      <section aria-labelledby="rules">
        <SectionHeading id="rules" en="Not allowed" ml="അനുവദിക്കില്ല" />
        <ul className="grid gap-x-6 gap-y-2.5 rounded-[28px] bg-warn p-5 sm:grid-cols-2">
          {g.notAllowed.map((r) => (
            <li key={r} className="flex items-center gap-2.5 font-semibold">
              <span className="grid size-6 shrink-0 place-items-center rounded-full bg-red-deep text-white" aria-hidden="true">
                <Icon name="close" size={13} />
              </span>
              {r}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="pack">
        <SectionHeading id="pack" en="Packing checklist" ml="ബാഗിൽ എന്തൊക്കെ" />
        <div className="grain on-dark rounded-[28px] bg-ink p-5 text-paper">
          <ChecklistCard items={g.packing} storageKey={`kk:packing:${t.slug}`} />
        </div>
        <div className="mt-3">
          <Callout kind="tip">{g.packingNote}</Callout>
        </div>
      </section>

      {g.training && (
        <section aria-labelledby="legs">
          <SectionHeading id="legs" en="Get your legs ready" ml="കാല് റെഡി ആക്കാം" />
          <Reveal kind="rise" as="ol" className="training grid gap-3 sm:grid-cols-4">
            {g.training.weeks.map((w, i) => (
              <li key={w.k} className="flex flex-col rounded-[24px] bg-paper p-4 shadow-[0_18px_40px_-30px_rgb(29_27_24/0.5)]" style={{ "--d": i } as CSSProperties}>
                <span className="mb-2 flex items-end gap-0.5" aria-hidden="true">
                  {Array.from({ length: g.training!.weeks.length }, (_, j) => (
                    <span key={j} className={`w-2.5 rounded-sm ${j <= i ? "bg-green" : "bg-line"}`} style={{ height: 8 + j * 6 }} />
                  ))}
                </span>
                <strong className="font-extrabold text-green-deep">{w.k}</strong>
                <span className="mt-1 leading-snug">{w.v}</span>
              </li>
            ))}
          </Reveal>
          <p className="mt-3 text-sm leading-snug text-ink-soft">{g.training.note}</p>
        </section>
      )}

      <section aria-labelledby="safe" className="grid gap-4">
        <SectionHeading id="safe" en="Stay safe" ml="സുരക്ഷിതമായി" />
        <ListCard icon="shield" title="On the trail" items={g.safety} tint="bg-red-deep text-white" />
        <div className="rounded-[28px] bg-[#e1efee] p-5">
          <h3 className="mb-2 text-xl font-extrabold">Contacts</h3>
          <dl className="flex flex-col gap-2">
            {g.contacts.map((c) => (
              <div key={c.k}>
                <dt className="inline font-extrabold">{c.k}: </dt>
                <dd className="inline">{c.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <p className="rounded-[28px] bg-orange p-5 text-lg leading-snug font-extrabold text-ink sm:p-6">{g.todo}</p>
    </>
  );
}

function DayBadge({ n }: { n: number }) {
  return (
    <span className="grid h-14 w-14 shrink-0 place-content-center rounded-2xl bg-ink text-center leading-none">
      <span className="text-[0.6875rem] font-extrabold tracking-wider text-paper">DAY</span>
      <span className="mt-0.5 text-2xl font-extrabold text-orange">{n}</span>
    </span>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="mt-2 flex flex-col gap-1.5">
      {items.map((p) => (
        <li key={p} className="flex gap-2.5 leading-snug">
          <span className="mt-[0.55em] size-1.5 shrink-0 rounded-full bg-orange" aria-hidden="true" />
          {p}
        </li>
      ))}
    </ul>
  );
}
