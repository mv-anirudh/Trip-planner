import Link from "next/link";
import type { CSSProperties } from "react";
import { Ml } from "@/components/ui/Ml";
import { summarise, thousands } from "@/lib/catalog";
import type { Trip } from "@/lib/schema";
import { ev } from "@/lib/track";

/** The sky colour behind the title, so the words stay readable over any drawing. */
function sky(trip: Trip) {
  const [g0, g1] = trip.heroGradient;
  // the tea morning is the one pale sky
  const pale = trip.scene === "tea";
  return {
    card: { background: `linear-gradient(180deg, ${g0}, ${g1})` } as CSSProperties,
    fade: { background: `linear-gradient(180deg, ${g0} 0%, color-mix(in oklab, ${g0} 75%, transparent) 55%, transparent 100%)` } as CSSProperties,
    text: pale ? "text-ink" : "on-dark text-paper",
  };
}

/** A tall travel poster: the place on its own sky, then a ticket stub with the price and how long. */
export function PosterCard({ trip, prefetch }: { trip: Trip; prefetch?: boolean }) {
  const s = summarise(trip);
  const look = sky(trip);
  return (
    <Link href={`/${trip.slug}`} prefetch={prefetch} {...ev("Open trip", { trip: trip.slug })} className="poster flex h-full flex-col rounded-[22px] bg-paper text-ink">
      <span className={`grain poster-art relative isolate block aspect-[4/5] overflow-hidden rounded-t-[22px] ${look.text}`} style={look.card}>
        {/* eslint-disable-next-line @next/next/no-img-element -- a tiny SVG has nothing to optimise */}
        <img src={`/posters/${trip.scene}.svg`} alt="" width={360} height={450} loading="lazy" decoding="async" className="poster-scene absolute inset-0 -z-10 h-full w-full object-cover object-bottom" />
        <span className="absolute inset-x-0 top-0 -z-10 h-[40%]" style={look.fade} aria-hidden="true" />
        {/* sized from the card's own width, so a long name never breaks mid-word */}
        <h3 className="px-[7cqw] pt-[7cqw]">
          <Ml className={`font-poster-ml block ${s.lead.nameMl.length >= 9 ? "text-[clamp(0.95rem,11cqw,1.9rem)]" : "text-[clamp(1.1rem,13.5cqw,2.3rem)]"}`}>{s.lead.nameMl}</Ml>
          <span className="font-poster block text-[clamp(0.9rem,8.4cqw,1.4rem)]">
            {s.lead.name}
            {s.lead.more && <span className="opacity-85"> {s.lead.more}</span>}
          </span>
        </h3>
      </span>
      <span className="ticket flex flex-1 flex-col justify-center px-3 py-2.5 leading-snug sm:px-4 sm:py-3">
        {s.budget && (
          <span className="tabular text-[0.9375rem] font-extrabold sm:text-lg">
            from {thousands(s.budget.min)} <span className="sr-only text-sm font-semibold whitespace-nowrap text-ink-soft sm:not-sr-only">per person</span>
          </span>
        )}
        <span className="text-[0.8125rem] font-semibold text-ink-soft sm:text-[0.9375rem]">{s.when}</span>
      </span>
    </Link>
  );
}
