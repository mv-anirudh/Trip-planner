import Link from "next/link";
import type { CSSProperties } from "react";
import { Homestay } from "@/components/scenery/Homestay";
import { Dhoni, Stupa } from "@/components/scenery/Stupa";
import { Gondola, Houseboat, Shikara } from "@/components/scenery/Dal";
import { GhatCar, PedalSwan } from "@/components/scenery/Nilgiri";
import { Longtail, SunsetSun, WatArun } from "@/components/scenery/Andaman";
import { andamanShapes, cloudPath, dalShapes, nilgiriShapes, forestRidge, ridgePath, rnd, snowRange, teaRows, valleyShapes, himalShapes } from "@/components/scenery/shapes";
import { Icon } from "@/components/ui/Icon";
import { Ml } from "@/components/ui/Ml";
import { total } from "@/lib/budget";
import type { Trip } from "@/lib/schema";
import { ev } from "@/lib/track";
import { TripFilter, type Filter } from "./TripFilter";

/** The trip's scenery, cropped to a wide strip. Drawn in the hero's 1200×600 space, bottom-anchored. */
function BandScene({ scene }: { scene: Trip["scene"] }) {
  if (scene === "andaman") {
    const k = andamanShapes(600);
    return (
      <>
        <SunsetSun cx={645} cy={398} r={104} animate={false} />
        <path d={k.karstFar} fill="#7d3566" />
        <path d={k.karstNear} fill="#55235a" />
        <path d={k.shore} fill="#35164a" />
        <WatArun transform="translate(420 442) scale(0.8)" animate={false} />
        <path d={k.sea} fill="#1f8a92" />
        <path d={k.reflection} stroke="#ffdc85" strokeWidth="6" strokeLinecap="round" fill="none" opacity="0.7" />
        <path d={k.swell} fill="#146a78" />
        <Longtail transform="translate(800 548) scale(1.05)" still />
      </>
    );
  }
  if (scene === "dal") {
    const k = dalShapes(600);
    return (
      <>
        <circle cx={330} cy={220} r={26} fill="#f3f6ff" />
        <path d={k.far.d} fill="#4f6d9e" />
        {k.far.caps.map((c, i) => <path key={i} d={c} fill="#eef4ff" />)}
        <path d={k.slope} fill="#e4edf8" />
        <path d={k.slopeShade} fill="#cddbee" />
        {k.pines.map((d, i) => <path key={`t${i}`} d={d} fill="#2b4566" />)}
        {k.stations.map((d, i) => <path key={`s${i}`} d={d} fill="#7a4126" />)}
        {k.pylons.map((d, i) => <path key={`p${i}`} d={d} fill="#1d2b44" />)}
        <Gondola cabins={3} animate={false} />
        <path d={k.hills} fill="#23395c" />
        <path d={k.lake} fill="#30598a" />
        <Houseboat transform="translate(470 520) scale(0.72)" smoke={false} windows={6} />
        <Shikara transform="translate(760 568)" still />
      </>
    );
  }
  if (scene === "nilgiri") {
    const k = nilgiriShapes(600);
    return (
      <>
        <circle cx={300} cy={250} r={32} fill="#fff6cf" />
        <path d={k.far} fill="#8fbfae" />
        <path d={k.mid} fill="#5fa08a" />
        <path d={k.hill} fill="#2f7c5e" />
        {k.terraces.map((d, i) => <path key={i} d={d} fill="none" stroke="#3f9972" strokeWidth="18" strokeLinecap="round" opacity="0.55" />)}
        <path d={k.road} fill="none" stroke="#17483a" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
        <path d={k.road} fill="none" stroke="#e9d9ae" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        <GhatCar f={0.3} body="#c8512a" animate={false} />
        <GhatCar f={0.66} body="#2f6fd0" animate={false} />
        <path d={k.pines.ridge} fill="#1d5a45" />
        {k.pines.trees.map((t, i) => <path key={i} d={t.d} fill="#1d5a45" />)}
        <path d={k.lake} fill="#2f9e8c" />
        <path d={k.glint} stroke="#c7efe2" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.7" />
        <PedalSwan transform="translate(250 560) scale(1.1)" still />
        <path d={k.bank} fill="#17603f" />
        {teaRows({ y: 588, rows: 3, seed: 9, gap: 26, x0: 520 }).map((r, i) => <path key={`t${i}`} d={r.d} fill={r.dark ? "#124c33" : "#1a6b45"} />)}
      </>
    );
  }
  if (scene === "himal") {
    const h = himalShapes(600);
    return (
      <>
        <circle cx={300} cy={290} r={34} fill="#fff0c9" />
        <path d={h.far.d} fill="#8f7fb4" />
        {h.far.caps.map((c, i) => <path key={i} d={c} fill="#fbe9ea" />)}
        <path d={h.fish} fill="#6a5a98" />
        {h.fishCaps.map((c, i) => <path key={i} d={c} fill="#fff4f0" />)}
        <path d={h.hills} fill="#2f5d58" />
        <path d={h.lake} fill="#58a6bd" />
        <path d={h.glint} stroke="#ffd9c2" strokeWidth="5" strokeLinecap="round" fill="none" />
        <Dhoni transform="translate(640 552)" />
        <path d={h.bank} fill="#2b3f3b" />
        <Stupa transform="translate(870 556) scale(0.8)" />
      </>
    );
  }
  if (scene === "valley") {
    const v = valleyShapes(600);
    return (
      <>
        <circle cx={880} cy={235} r={30} fill="#ffe3cf" />
        <path d={v.far.d} fill="#86689a" />
        {v.far.caps.map((c, i) => <path key={i} d={c} fill="#f6eaf1" />)}
        <path d={v.left.d} fill="#4c3564" />
        <path d={v.right.d} fill="#4c3564" />
        {[...v.left.trees, ...v.right.trees].map((t, i) => (
          <g key={i}>
            <path d={t.d} fill="#4c3564" />
            {t.caps.map((c, k) => <path key={k} d={c} fill="#efe4ef" />)}
          </g>
        ))}
        <path d={v.river} fill="#5cc0bd" />
        <Homestay transform="translate(905 470) scale(0.36)" smoke={false} />
        <Homestay transform="translate(1010 452) scale(0.3)" smoke={false} />
        <path d={v.bankL} fill="#2b1d3d" />
        <path d={v.bankR} fill="#2b1d3d" />
        <path d={v.snowL} fill="#f1e8f0" />
      </>
    );
  }
  if (scene === "pine") {
    const far = snowRange({ y: 360, amp: 170, seed: 31, n: 5, cap: 0.55, bottom: 600 });
    const back = forestRidge({ y: 420, amp: 40, seed: 37, trees: 18, hMin: 46, hMax: 74, bottom: 600 });
    const front = forestRidge({ y: 490, amp: 34, seed: 43, trees: 11, hMin: 90, hMax: 140, bottom: 600 });
    return (
      <>
        <circle cx={960} cy={210} r={30} fill="#fff6dc" />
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
        {Array.from({ length: 24 }, (_, i) => (
          <circle key={i} cx={rnd(7, i) * 1200} cy={140 + rnd(9, i) * 160} r={1.2 + rnd(3, i) * 1.8} fill="#fff" opacity={0.4 + rnd(5, i) * 0.5} />
        ))}
        <circle cx={820} cy={230} r={30} fill="#f3f6ff" />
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

const SNOW: Trip["scene"][] = ["snow", "pine", "valley", "dal"];

/** What the filters read off a trip. "From Kerala" means the plan's first stop is in Kerala (south of ~12.8°N). */
function facts(trip: Trip) {
  const budget = trip.budget.status === "ready" && !trip.budget.partial && trip.budget.items.length ? total(trip.budget.items, trip.budget.groupDefault) : null;
  const start = trip.route.stops[0];
  return {
    budget,
    snow: SNOW.includes(trip.scene),
    kerala: start.lat < 12.8 && start.lon > 74.8 && start.lon < 77.5,
    under10k: budget !== null && budget.min < 10000,
  };
}

const k = (n: number) => `₹${(Math.round(n / 100) / 10).toLocaleString("en-IN", { maximumFractionDigits: 1 })}k`;

/** One trip as a wide strip of its own scenery. The strips overlap like a pile of postcards. */
function TripBand({ trip, isNew }: { trip: Trip; isNew: boolean }) {
  const f = facts(trip);
  const dark = trip.scene !== "tea";
  const [g0, g1] = trip.heroGradient;
  const days = trip.tagline.split("·")[0].trim();
  const from = trip.tagline.split("·")[1]?.trim();
  const englishName = [...trip.places.map((p) => p.name)].join(" + ");
  const tags = [f.snow && "snow", f.kerala && "kerala", f.under10k && "under10k"].filter(Boolean).join(" ");
  return (
    <li data-tags={tags} className="band-item">
      <Link
        href={`/${trip.slug}`}
        {...ev("Open trip", { trip: trip.slug })}
        className={`band group grain relative isolate flex min-h-[12.5rem] overflow-hidden rounded-[28px] sm:min-h-[13.5rem] ${dark ? "on-dark text-paper" : "text-ink"}`}
        style={{ background: `linear-gradient(180deg, ${g0}, ${g1})`, "--band-bg": g0 } as CSSProperties}
      >
        <svg
          viewBox="0 170 1200 430"
          preserveAspectRatio="xMaxYMax slice"
          className="band-scene absolute inset-y-0 right-0 -z-10 h-full w-[115%] max-w-none sm:w-[78%]"
          aria-hidden="true"
        >
          <BandScene scene={trip.scene} />
        </svg>
        {/* the copy sits on the trip's own sky colour, which fades into the scenery */}
        <span
          className="absolute inset-0 -z-10"
          style={{ background: `linear-gradient(90deg, ${g0} 0%, ${g0} 34%, color-mix(in oklab, ${g0} 55%, transparent) 62%, transparent 85%)` }}
          aria-hidden="true"
        />
        <span className="relative flex w-full flex-col justify-between gap-4 p-5 sm:p-7">
          <span className="block max-w-[min(30rem,82%)]">
            <Ml className="font-poster-ml block text-[clamp(1.9rem,8.4vw,3rem)] leading-[1.15]">{trip.titleMl.split(",")[0]}</Ml>
            <span className="font-poster mt-1 block text-[clamp(1.05rem,4.4vw,1.5rem)] opacity-90">
              {englishName}
              {trip.titleSuffix && <span className="opacity-75"> {trip.titleSuffix}</span>}
            </span>
          </span>
          <span className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pr-14 text-[0.9375rem] font-bold sm:pr-16">
            <span className="inline-flex items-center gap-1.5">
              <Icon name="days" size={17} className="opacity-80" />
              {days}
            </span>
            {from && (
              <span className="inline-flex items-center gap-1.5">
                <Icon name="pin" size={17} className="opacity-80" />
                {from.replace(/^from /, "From ")}
              </span>
            )}
            {f.budget && (
              <span className="tabular inline-flex items-center gap-1.5">
                <Icon name="budget" size={17} className="opacity-80" />
                {k(f.budget.min)}–{k(f.budget.max).slice(1)}
                <span className="sr-only"> per person</span>
              </span>
            )}
          </span>
        </span>
        <span className="band-go absolute right-4 bottom-5 grid size-12 place-items-center rounded-full bg-paper text-ink shadow-[0_8px_18px_-8px_rgb(0_0_0/0.55)] sm:right-6 sm:bottom-6">
          <Icon name="arrow" size={20} />
          <span className="sr-only">Open the plan</span>
        </span>
        {isNew && (
          <span className="absolute top-4 right-4 rotate-[4deg] rounded-full bg-sun px-3 py-1 text-sm font-extrabold tracking-wide text-ink uppercase shadow-[0_6px_14px_-6px_rgb(29_27_24/0.5)] sm:top-5 sm:right-6">
            New
          </span>
        )}
      </Link>
    </li>
  );
}

/**
 * The home page's trips: a pile of wide postcards, newest on top, with filters once
 * there's something to filter. Rendered on the server; only the filter is client code.
 */
export function TripStack({ trips }: { trips: Trip[] }) {
  const newest = [...trips].sort((a, b) => b.order - a.order);
  const all = newest.map(facts);
  const count = (key: "snow" | "kerala" | "under10k") => all.filter((f) => f[key]).length;
  const filters: Filter[] = (
    [
      { id: "snow", label: "Snow", count: count("snow") },
      { id: "kerala", label: "From Kerala", count: count("kerala") },
      { id: "under10k", label: "Starts under ₹10k", count: count("under10k") },
    ] satisfies Filter[]
  ).filter((x) => x.count > 0 && x.count < trips.length);
  return (
    <TripFilter filters={filters} total={trips.length}>
      <ul className="band-stack">
        {newest.map((t, i) => (
          <TripBand key={t.slug} trip={t} isNew={i === 0 && trips.length > 1} />
        ))}
      </ul>
    </TripFilter>
  );
}
