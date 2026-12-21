"use client";

import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { Ml } from "@/components/ui/Ml";
import { ev } from "@/lib/track";
import { useNow } from "./Countdown";

export type BannerGuide = { slug: string; title: string; stampMl: string; hook: string; startsOn: string; endsAt: string; count: number };

/** Home-page strip for an event guide that's coming up. It hides itself once the night is over, even on an old build. */
export function EventBanner({ g }: { g: BannerGuide }) {
  const t = useNow();
  if (t && t > Date.parse(g.endsAt)) return null;
  return (
    <Link
      href={`/events/${g.slug}`}
      {...ev("Event banner", { event: g.slug })}
      className="group grain on-dark relative flex items-center gap-4 overflow-hidden rounded-[28px] p-5 text-paper shadow-[0_22px_44px_-30px_rgb(11_22_54/0.9)] transition-transform duration-200 ease-[var(--ease-out-expo)] hover:-translate-y-0.5 active:scale-[0.99] sm:p-6"
      style={{ background: "linear-gradient(120deg, #0b1636 0%, #241d4f 100%)" }}
    >
      <svg viewBox="0 0 60 60" className="relative z-[2] size-14 shrink-0 sm:size-16" aria-hidden="true">
        {Array.from({ length: 12 }, (_, i) => {
          const a = (i * Math.PI) / 6;
          return (
            <line
              key={i}
              x1={Math.round((30 + Math.cos(a) * 9) * 100) / 100}
              y1={Math.round((30 + Math.sin(a) * 9) * 100) / 100}
              x2={Math.round((30 + Math.cos(a) * 26) * 100) / 100}
              y2={Math.round((30 + Math.sin(a) * 26) * 100) / 100}
              stroke={["#ffd43b", "#f2a33a", "#e2452f", "#9fd3ea"][i % 4]}
              strokeWidth={3}
              strokeLinecap="round"
            />
          );
        })}
      </svg>
      <span className="relative z-[2] min-w-0 flex-1">
        <Ml className="block text-sm font-bold text-sun">{g.stampMl}</Ml>
        <span className="block font-poster text-[clamp(1.7rem,7vw,2.4rem)]">{g.title}</span>
        <span className="mt-1 block leading-snug font-semibold text-paper/85">
          {g.count} plans on a map, from {g.startsOn}. Tickets and timings in one place.
        </span>
      </span>
      <span className="relative z-[2] grid size-11 shrink-0 place-items-center rounded-full bg-sun text-ink transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">
        <Icon name="arrow" size={20} />
      </span>
    </Link>
  );
}
