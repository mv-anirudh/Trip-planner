import Link from "next/link";
import type { CSSProperties } from "react";
import { Homestay } from "@/components/scenery/Homestay";
import { cloudPath, forestRidge, ridgePath, rnd, snowRange, teaRows } from "@/components/scenery/shapes";
import { Icon } from "@/components/ui/Icon";
import { Ml } from "@/components/ui/Ml";
import { Pill } from "@/components/ui/Pill";
import type { Trip } from "@/lib/schema";
import { ev } from "@/lib/track";

function CardScene({ scene }: { scene: Trip["scene"] }) {
  if (scene === "pine") {
    const far = snowRange({ y: 360, amp: 170, seed: 31, n: 5, cap: 0.55, bottom: 600 });
    const back = forestRidge({ y: 420, amp: 40, seed: 37, trees: 18, hMin: 46, hMax: 74, bottom: 600 });
    const front = forestRidge({ y: 490, amp: 34, seed: 43, trees: 11, hMin: 90, hMax: 140, bottom: 600 });
    return (
      <>
        <path d={far.d} fill="#5f8790" />
        {far.caps.map((c, i) => <path key={i} d={c} fill="#eef5f6" />)}
        <path d={back.ridge} fill="#2c5a50" />
        {back.trees.map((t, i) => <path key={`b${i}`} d={t.d} fill="#2c5a50" />)}
        <path d={front.ridge} fill="#173d34" />
        {front.trees.map((t, i) => (
          <g key={`f${i}`}>
            <path d={t.d} fill="#173d34" />
            {t.caps.map((c, k) => <path key={k} d={c} fill="#eaf3f2" />)}
          </g>
        ))}
        <Homestay transform="translate(900 548) scale(0.8)" smoke={false} />
        <path d={ridgePath({ y: 548, amp: 12, seed: 47, bumps: 2, bottom: 600 })} fill="#e9f1f2" />
        <path d="M-60 578 C300 560 700 590 1260 572 L1260 600 L-60 600Z" fill="#4f93ad" />
      </>
    );
  }
  if (scene === "snow") {
    const far = snowRange({ y: 360, amp: 210, seed: 4, n: 5, cap: 0.5, bottom: 600 });
    const mid = snowRange({ y: 450, amp: 150, seed: 7, n: 6, cap: 0.42, bottom: 600 });
    return (
      <>
        <path d={far.d} fill="#5b6f93" />
        {far.caps.map((c, i) => <path key={i} d={c} fill="#eaf2ff" />)}
        <path d={mid.d} fill="#41557b" />
        {mid.caps.map((c, i) => <path key={`m${i}`} d={c} fill="#dbe8fa" />)}
        <path d={ridgePath({ y: 540, amp: 30, seed: 21, bottom: 600 })} fill="#eef4fb" />
      </>
    );
  }
  return (
    <>
      <circle cx={760} cy={310} r={70} fill="#fff3b0" />
      <path d={ridgePath({ y: 330, amp: 50, seed: 61, bumps: 3, bottom: 600 })} fill="#c98879" />
      <path d="M430 345 L560 205 L600 240 L640 215 L790 345Z" fill="#a8645d" />
      {Array.from({ length: 11 }, (_, i) => (
        <path key={i} d={cloudPath(-40 + i * 120 + rnd(3, i) * 40, 352 + (i % 3) * 14, 0.9 + rnd(4, i) * 0.5)} fill="#fff" />
      ))}
      <rect x="-60" y="372" width="1320" height="240" fill="#fff" />
      <path d={ridgePath({ y: 450, amp: 60, seed: 12, bumps: 3, bottom: 600 })} fill="#3f7c64" />
      {teaRows({ y: 480, rows: 4, seed: 5, gap: 30 }).map((r, i) => <path key={`t${i}`} d={r.d} fill={r.dark ? "#17603f" : "#1e7a52"} />)}
    </>
  );
}

/** The trip's route as a dotted line of stops, start to end, like the logo's route. */
function RouteStrip({ trip }: { trip: Trip }) {
  const stops = trip.route.stops;
  const first = stops[0], last = stops[stops.length - 1];
  return (
    <span className="mt-5 block">
      <span className="sr-only">Route: {first.name} to {last.name}, {stops.length} stops.</span>
      <span className="flex items-center gap-2.5 text-[0.8125rem] font-extrabold tracking-wide uppercase" aria-hidden="true">
        <span className="shrink-0">{first.name}</span>
        <span className="strip relative flex h-4 min-w-0 flex-1 items-center justify-between">
          <span className="absolute inset-x-1 top-1/2 h-0 -translate-y-1/2 border-t-[3px] border-dotted border-current opacity-60" />
          {stops.map((s, i) => (
            <span
              key={s.name}
              className={`strip-dot relative rounded-full border-2 ${i === 0 || i === stops.length - 1 ? "size-3.5 bg-red-deep" : "size-2.5 bg-current"} border-[color:var(--card-bg)]`}
              style={{ "--i": Math.min(i, 10) } as CSSProperties}
            />
          ))}
        </span>
        <span className="shrink-0">{last.name}</span>
      </span>
      <span className="mt-1 block text-[0.8125rem] font-semibold opacity-80">{stops.length} stops</span>
    </span>
  );
}

/** A trip as a small poster. The whole card is the link; the poster lifts, the link stays put. */
export function TripCard({ trip, index }: { trip: Trip; index: number }) {
  const dark = trip.scene !== "tea";
  const [first, ...rest] = trip.places;
  const budget = trip.chips.find((c) => c.icon === "budget");
  const season = trip.chips.find((c) => c.icon === "season");
  return (
    <Link href={`/${trip.slug}`} {...ev("Open trip", { trip: trip.slug })} className="card-link group block h-full rounded-[32px]">
      <span
        className={`card-surface grain relative flex h-full flex-col overflow-hidden rounded-[32px] shadow-[0_24px_50px_-30px_rgb(29_27_24/0.7)] [container-type:inline-size] ${dark ? "on-dark text-paper" : "text-ink"}`}
        style={{ background: `linear-gradient(180deg, ${trip.heroGradient[0]}, ${trip.heroGradient[1]} 80%)`, "--card-bg": trip.heroGradient[0] } as CSSProperties}
      >
        <span className="relative z-[2] block p-6 sm:p-7">
          <span className="sr-only">Trip {index + 1}: </span>
          <Ml className="font-poster-ml block whitespace-nowrap" style={{ fontSize: `min(4.5rem, calc((100cqi - 3.5rem) / ${(first.nameMl.length * 0.8).toFixed(2)}))` }}>{first.nameMl}</Ml>
          <span className="font-poster block text-[clamp(1.7rem,8vw,2.6rem)]">
            {first.name}
            {rest.map((p) => (
              <span key={p.name} className="block text-[0.62em]">+ {p.name}</span>
            ))}
            {trip.titleSuffix && <span className="block text-[0.62em]">{trip.titleSuffix}</span>}
          </span>
          <span className={`mt-3 block max-w-[36ch] leading-snug font-semibold ${dark ? "text-paper/90" : "text-ink/85"}`}>{trip.hook}</span>
          <RouteStrip trip={trip} />
          <span className="mt-5 flex flex-wrap gap-2">
            <Pill pop={false} icon="days" tilt={-2}>{trip.tagline}</Pill>
            {budget ? (
              <Pill pop={false} icon="budget" tone="ink" tilt={1.5}>{budget.text}</Pill>
            ) : (
              season && <Pill pop={false} icon="season" tone="ink" tilt={1.5}>{season.text}</Pill>
            )}
          </span>
        </span>
        {/* the scenery sits below the copy, never under it; the button rides on it */}
        <span className="relative mt-auto block h-48 sm:h-52">
          <svg viewBox="0 0 1200 600" preserveAspectRatio="xMidYMax slice" className="card-scene absolute inset-x-0 -top-10 bottom-0 h-[calc(100%+2.5rem)] w-full" aria-hidden="true">
            <CardScene scene={trip.scene} />
          </svg>
          <span className="absolute bottom-5 left-5 z-[2] inline-flex min-h-12 items-center gap-2 rounded-full bg-paper px-5 font-extrabold text-ink shadow-[0_8px_18px_-8px_rgb(0_0_0/0.5)] sm:left-6">
            Open the plan <Icon name="arrow" size={18} className="transition-transform duration-200 group-hover:translate-x-1" />
          </span>
        </span>
      </span>
    </Link>
  );
}
