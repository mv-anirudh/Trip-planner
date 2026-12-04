import Link from "next/link";
import type { CSSProperties } from "react";
import { cloudPath, ridgePath, rnd, snowRange, teaRows } from "@/components/scenery/shapes";
import { Icon } from "@/components/ui/Icon";
import { Ml } from "@/components/ui/Ml";
import { Pill } from "@/components/ui/Pill";
import { fitMl } from "@/lib/fit";
import type { Trip } from "@/lib/schema";

function CardScene({ scene }: { scene: Trip["scene"] }) {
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

/** A trip as a small poster. The whole card is the link. */
export function TripCard({ trip, index }: { trip: Trip; index: number }) {
  const light = trip.scene === "snow";
  const [first, ...rest] = trip.places;
  const budget = trip.chips.find((c) => c.icon === "budget");
  return (
    <Link
      href={`/${trip.slug}`}
      className={`grain group relative flex min-h-[30rem] flex-col overflow-hidden rounded-[32px] shadow-[0_24px_50px_-30px_rgb(29_27_24/0.7)] transition-transform duration-300 ease-out hover:-translate-y-1 sm:min-h-[34rem] ${light ? "on-dark text-paper" : "text-ink"}`}
      style={{ background: `linear-gradient(180deg, ${trip.heroGradient[0]}, ${trip.heroGradient[1]} 80%)` } as CSSProperties}
    >
      <svg viewBox="0 0 1200 600" preserveAspectRatio="xMidYMax slice" className="absolute inset-x-0 bottom-0 h-[55%] w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]" aria-hidden="true">
        <CardScene scene={trip.scene} />
      </svg>
      <div className="relative z-[2] p-6">
        <span className="sr-only">Trip {index + 1}: </span>
        <Ml className="font-poster-ml block" style={{ fontSize: fitMl(first.nameMl, "4rem", "5.5rem") }}>{first.nameMl}</Ml>
        <span className="font-poster block text-[clamp(1.7rem,8vw,2.6rem)]">
          {first.name}
          {rest.map((p) => (
            <span key={p.name} className="block text-[0.62em]">+ {p.name}</span>
          ))}
        </span>
        <span className="mt-4 flex flex-wrap gap-2">
          <Pill pop={false} icon="days" tilt={-2}>{trip.tagline}</Pill>
          {budget && <Pill pop={false} icon="budget" tone="ink" tilt={1.5}>{budget.text}</Pill>}
        </span>
      </div>
      <span className="relative z-[2] mt-auto mr-auto mb-5 ml-5 inline-flex min-h-12 items-center gap-2 rounded-full bg-paper px-5 font-extrabold text-ink shadow-[0_8px_18px_-8px_rgb(0_0_0/0.5)]">
        Open the plan <Icon name="arrow" size={18} className="transition-transform group-hover:translate-x-1" />
      </span>
    </Link>
  );
}
