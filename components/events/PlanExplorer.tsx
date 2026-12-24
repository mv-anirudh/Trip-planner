"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Callout } from "@/components/trip/Callout";
import { Icon } from "@/components/ui/Icon";
import { Ml } from "@/components/ui/Ml";
import type { EventPlaceT } from "@/lib/eventSchema";
import type { EventMap } from "@/lib/geo";
import { ev } from "@/lib/track";
import { phaseAt, useNow } from "./Countdown";

type Mark = { x: number; y: number; text: string; rotate?: number };

// Firework colours from the brand palette, rotated per pin so neighbours don't match.
const SPARKS = ["#ffd43b", "#f2a33a", "#e2452f", "#9fd3ea", "#fffaee"];
// Rounded so the server's and the browser's trigonometry agree when the page hydrates.
const r2 = (v: number) => Math.round(v * 100) / 100;
const RAYS = Array.from({ length: 12 }, (_, i) => {
  const a = (i * Math.PI * 2) / 12;
  return { x1: r2(Math.cos(a) * 9), y1: r2(Math.sin(a) * 9), x2: r2(Math.cos(a) * 30), y2: r2(Math.sin(a) * 30), dx: r2(Math.cos(a + 0.26) * 38), dy: r2(Math.sin(a + 0.26) * 38) };
});

function reducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function Burst({ x, y, shift, go }: { x: number; y: number; shift: number; go: number }) {
  return (
    <g className="burst" data-go={go ? "" : undefined} transform={`translate(${x} ${y})`}>
      {RAYS.map((a, i) => (
        <line
          key={i}
          x1={a.x1}
          y1={a.y1}
          x2={a.x2}
          y2={a.y2}
          stroke={SPARKS[(i + shift) % SPARKS.length]}
          strokeWidth={2.6}
          strokeLinecap="round"
        />
      ))}
      {RAYS.map((a, i) => (
        <circle key={`d${i}`} cx={a.dx} cy={a.dy} r={1.9} fill={SPARKS[(i + shift + 2) % SPARKS.length]} />
      ))}
    </g>
  );
}

/** The night map: the home state lit, numbered pins that link to their cards, fireworks over the pins. */
function NightMap({
  map,
  places,
  marks,
  dimmed,
  active,
  bursts,
}: {
  map: EventMap;
  places: EventPlaceT[];
  marks: Mark[];
  dimmed: Set<string>;
  active: string | null;
  bursts: Record<string, number>;
}) {
  const ref = useRef<SVGSVGElement>(null);
  // pins drop north to south, whatever order the list is in
  const dropOrder = [...places.keys()].sort((a, b) => map.pins[a].y - map.pins[b].y);
  const stars = Array.from({ length: 22 }, (_, i) => ({ x: r2((i * 137.5) % (map.width * 0.42)), y: r2(((i * 211.7) % (map.height - 40)) + 20), r: i % 4 === 0 ? 1.6 : 1 }));

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) delete el.dataset.offscreen;
      else el.dataset.offscreen = "";
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <svg
      ref={ref}
      viewBox={`0 0 ${map.width} ${map.height}`}
      className="night-map block h-auto w-full md:h-full md:max-h-[calc(100svh-3rem)]"
      role="group"
      aria-label={`Map of ${places.length} New Year's Eve plans`}
    >
      {stars.map((s, i) => (
        <circle key={i} className="star" cx={s.x} cy={s.y} r={s.r} fill="#fffaee" opacity={0.5} style={{ "--i": i } as CSSProperties} />
      ))}
      {map.land.map((st) =>
        st.home ? (
          <g key={st.name}>
            <path className="land-home" d={st.d} fill="#165e3f" fillOpacity={0.62} />
            <path className="coast" d={st.d} pathLength={1} fill="none" stroke="#ffd43b" strokeWidth={1.6} strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
          </g>
        ) : (
          <path key={st.name} d={st.d} fill="#232a52" stroke="#3a4274" strokeWidth={1} strokeLinejoin="round" />
        ),
      )}
      {marks.map((m) => (
        <text
          key={m.text}
          x={m.x}
          y={m.y}
          transform={m.rotate ? `rotate(${m.rotate} ${m.x} ${m.y})` : undefined}
          textAnchor="middle"
          fill="#fffaee"
          fillOpacity={0.4}
          fontSize={13}
          fontWeight={800}
          letterSpacing="0.22em"
        >
          {m.text}
        </text>
      ))}
      {places.map((p, i) => {
        const { x, y } = map.pins[i];
        const left = p.labelSide === "left";
        return (
          <g key={p.id} className="pin" data-dim={dimmed.has(p.id) ? "" : undefined} data-active={active === p.id ? "" : undefined}>
            <circle className="pin-halo" cx={x} cy={y - 19} r={20} fill="#ffd43b" fillOpacity={0.35} />
            <a href={`#plan-${p.id}`} aria-label={`${i + 1}. ${p.pin}: ${p.name}`} {...ev("Event map pin", { place: p.id })}>
              <g className="pin-drop" style={{ "--i": dropOrder.indexOf(i) } as CSSProperties}>
                <g className="pin-body">
                  <path
                    d={`M${x} ${y}C${x - 4} ${y - 8} ${x - 11} ${y - 12} ${x - 11} ${y - 19}A11 11 0 1 1 ${x + 11} ${y - 19}C${x + 11} ${y - 12} ${x + 4} ${y - 8} ${x} ${y}Z`}
                    fill="#ffd43b"
                    stroke="#1d1b18"
                    strokeWidth={2}
                  />
                  <text x={x} y={y - 14.5} textAnchor="middle" fontSize={13} fontWeight={900} fill="#1d1b18">
                    {i + 1}
                  </text>
                </g>
                <text
                  x={left ? x - 17 : x + 17}
                  y={y - 14}
                  textAnchor={left ? "end" : "start"}
                  fontSize={16}
                  fontWeight={800}
                  fill="#fffaee"
                  stroke="#0b1636"
                  strokeWidth={4}
                  paintOrder="stroke"
                  strokeLinejoin="round"
                >
                  {p.pin}
                </text>
              </g>
            </a>
            {/* a new key restarts the animation for each burst */}
            <Burst key={bursts[p.id] ?? 0} x={x} y={y - 19} shift={i} go={bursts[p.id] ?? 0} />
          </g>
        );
      })}
    </svg>
  );
}

function PlanCard({ p, n, hidden, cardRef }: { p: EventPlaceT; n: number; hidden: boolean; cardRef: (el: HTMLElement | null) => void }) {
  return (
    <article
      ref={cardRef}
      id={`plan-${p.id}`}
      data-place={p.id}
      hidden={hidden}
      aria-labelledby={`plan-${p.id}-name`}
      className="plan-card scroll-mt-6 rounded-[28px] bg-paper p-5 text-ink shadow-[0_22px_44px_-30px_rgb(0_0_0/0.8)] sm:p-6"
    >
      <div className="flex items-start gap-3.5">
        <span className="grid size-11 shrink-0 place-items-center rounded-full border-2 border-ink bg-sun font-poster text-2xl" aria-hidden="true">
          {n}
        </span>
        <div className="min-w-0 flex-1">
          <h3 id={`plan-${p.id}-name`} className="text-xl leading-tight font-extrabold sm:text-[1.375rem]">
            <span className="sr-only">{n}. </span>
            {p.name}
          </h3>
          <Ml className="mt-0.5 block text-[0.9375rem] font-bold text-green-deep">{p.areaMl}</Ml>
        </div>
        <span className="shrink-0 rounded-full bg-ink px-3 py-1 text-sm font-extrabold whitespace-nowrap text-sun">{p.badge}</span>
      </div>

      <p className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 font-bold">
        <span className="inline-flex items-center gap-1.5">
          <Icon name="days" size={18} className="text-red-deep" /> {p.when}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Icon name="pin" size={18} className="text-red-deep" /> {p.area}
        </span>
      </p>

      <dl className="mt-4 flex flex-col gap-2.5 border-t border-line pt-4">
        {p.facts.map((f) => (
          <div key={f.k} className="leading-snug">
            <dt className="inline font-extrabold">{f.k}: </dt>
            <dd className="inline">{f.v}</dd>
          </div>
        ))}
      </dl>

      {p.note && (
        <div className="mt-4">
          <Callout kind={p.note.kind}>{p.note.text}</Callout>
        </div>
      )}

      {p.link && (
        <a
          href={p.link.url}
          rel="noopener"
          {...ev("Event booking link", { place: p.id })}
          className="mt-5 inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-5 font-bold text-sun transition-[transform,background-color] duration-150 hover:bg-[#33302b] active:scale-[0.97]"
        >
          {p.link.label} <Icon name="arrow" size={18} />
          <span className="sr-only"> (opens {new URL(p.link.url).hostname.replace(/^www\./, "")})</span>
        </a>
      )}
      {p.bookHint && (
        <p className="mt-5 flex items-start gap-2.5 rounded-2xl bg-cream px-4 py-3 leading-snug font-bold">
          <Icon name="ticket" size={20} className="mt-0.5 shrink-0 text-red-deep" />
          {p.bookHint}
        </p>
      )}
    </article>
  );
}

/**
 * The guide's working part. Phones: intro, map, filters, cards in one column.
 * Wider screens: the map stays pinned beside the cards and fires over whichever plan is in view.
 */
export function PlanExplorer({
  intro,
  places,
  filters,
  map,
  marks,
  countdownTo,
  endsAt,
  pricesNote,
}: {
  intro: ReactNode;
  places: EventPlaceT[];
  filters: { id: string; label: string }[];
  map: EventMap;
  marks: Mark[];
  countdownTo: string;
  endsAt: string;
  pricesNote: string;
}) {
  const [filter, setFilter] = useState<string | null>(null);
  const [active, setActive] = useState<string | null>(null);
  const [bursts, setBursts] = useState<Record<string, number>>({});
  const cards = useRef(new Map<string, HTMLElement>());
  const visible = useRef<string[]>([]);

  const shown = places.filter((p) => !filter || p.tags.includes(filter));
  const dimmed = new Set(places.filter((p) => !shown.includes(p)).map((p) => p.id));
  const dimmedRef = useRef(dimmed);
  useEffect(() => {
    dimmedRef.current = dimmed;
  });
  const activeRef = useRef<string | null>(null);

  const fire = useCallback((id: string) => {
    if (reducedMotion()) return;
    setBursts((b) => ({ ...b, [id]: (b[id] ?? 0) + 1 }));
  }, []);

  // Opening show: each pin bursts as it lands, north to south. Then an occasional burst somewhere on the map.
  useEffect(() => {
    if (reducedMotion()) return;
    const order = [...places.keys()].sort((a, b) => map.pins[a].y - map.pins[b].y);
    const timers = order.map((i, k) => window.setTimeout(() => fire(places[i].id), 1450 + k * 220));
    const ambient = window.setInterval(() => {
      if (document.hidden) return;
      const lit = places.filter((p) => !dimmedRef.current.has(p.id));
      if (lit.length) fire(lit[Math.floor(Math.random() * lit.length)].id);
    }, 2600);
    return () => {
      timers.forEach(clearTimeout);
      clearInterval(ambient);
    };
  }, [places, map.pins, fire]);

  // At midnight the whole coast goes off.
  const t = useNow();
  const night = t > 0 && phaseAt(t, countdownTo, endsAt) === "night";
  useEffect(() => {
    if (!night || reducedMotion()) return;
    const id = window.setInterval(() => places.forEach((p, i) => window.setTimeout(() => fire(p.id), i * 140)), 1700);
    return () => clearInterval(id);
  }, [night, places, fire]);

  // The card nearest the top of the screen is the active one: its pin glows and bursts.
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const id = (e.target as HTMLElement).dataset.place!;
          visible.current = e.isIntersecting ? [...visible.current.filter((v) => v !== id), id] : visible.current.filter((v) => v !== id);
        }
        const top = places.find((p) => visible.current.includes(p.id))?.id ?? null;
        if (top === activeRef.current) return;
        activeRef.current = top;
        setActive(top);
        // the map sits beside the cards only on wider screens; on phones it's scrolled away
        if (top && window.matchMedia("(min-width: 48rem)").matches) fire(top);
      },
      { rootMargin: "-30% 0px -55% 0px" },
    );
    cards.current.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [places, fire, filter]);

  // Cards rise in the first time they scroll into view, and again when a filter brings them back.
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") {
      cards.current.forEach((el) => (el.dataset.seen = ""));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          (e.target as HTMLElement).dataset.seen = "";
          io.unobserve(e.target);
        }
      },
      { threshold: 0.12 },
    );
    cards.current.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [filter]);

  const chip = (on: boolean) =>
    `inline-flex min-h-11 items-center gap-1.5 rounded-full border-2 px-4 text-[0.9375rem] font-bold transition-[background-color,color,border-color,transform] duration-150 active:scale-[0.96] ${
      on ? "border-sun bg-sun text-ink" : "border-paper/35 text-paper hover:border-paper/70"
    }`;

  return (
    <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] gap-x-12 px-5 sm:px-6 md:grid-cols-[minmax(0,1fr)_minmax(300px,400px)] md:grid-rows-[auto_1fr]">
      <div className="md:col-start-1">{intro}</div>

      <div className="-mx-2 mt-8 md:sticky md:top-6 md:col-start-2 md:row-span-2 md:row-start-1 md:mx-0 md:mt-6 md:self-start">
        <NightMap map={map} places={places} marks={marks} dimmed={dimmed} active={active} bursts={bursts} />
      </div>

      <section aria-labelledby="plans-heading" className="mt-10 md:col-start-1 md:mt-12">
        <h2 id="plans-heading" className="font-poster text-[clamp(2.4rem,11vw,3.6rem)] text-paper">
          The {places.length} plans
        </h2>
        <Ml className="mt-1 block text-lg font-bold text-paper/80">ബജറ്റ് നോക്കി എടുക്കാം</Ml>

        <div role="group" aria-label="Filter plans" className="mt-5 flex flex-wrap gap-2">
          <button type="button" aria-pressed={!filter} className={chip(!filter)} onClick={() => setFilter(null)}>
            All {places.length}
          </button>
          {filters.map((f) => {
            const count = places.filter((p) => p.tags.includes(f.id)).length;
            return (
              <button
                key={f.id}
                type="button"
                aria-pressed={filter === f.id}
                className={chip(filter === f.id)}
                onClick={() => setFilter(filter === f.id ? null : f.id)}
                {...ev("Event filter", { filter: f.id })}
              >
                {f.label} <span className={`tabular ${filter === f.id ? "text-ink/70" : "text-paper/60"}`}>{count}</span>
              </button>
            );
          })}
        </div>
        <p className="mt-3 min-h-6 text-sm font-semibold text-paper/75" aria-live="polite">
          {filter ? `Showing ${shown.length} of ${places.length}. The others are dimmed on the map.` : "Tap a pin to jump to its plan."}
        </p>

        <div className="mt-4 flex flex-col gap-5">
          {places.map((p, i) => (
            <PlanCard
              key={`${p.id}-${filter ?? "all"}`}
              p={p}
              n={i + 1}
              hidden={dimmed.has(p.id)}
              cardRef={(el) => {
                if (el) cards.current.set(p.id, el);
                else cards.current.delete(p.id);
              }}
            />
          ))}
        </div>
        <p className="mt-5 text-sm leading-snug font-semibold text-paper/75">{pricesNote}</p>
      </section>
    </div>
  );
}
