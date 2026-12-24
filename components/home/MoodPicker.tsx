"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Ml } from "@/components/ui/Ml";
import { FILTERS, type FilterId } from "@/lib/catalog";
import { whatsappHref } from "@/lib/share";
import { ev, track } from "@/lib/track";

export type Pick = { slug: string; name: string; tags: FilterId[]; card: ReactNode; message: string; url: string };

const MOODS: Record<FilterId, { icon: IconName; says: string }> = {
  short: { icon: "days", says: "Leave ഒന്നും വേണ്ട. ഇത് മതി!" },
  under10k: { icon: "budget", says: "Pocket നോക്കി പേടിക്കണ്ട, ഇത് set ആണ്." },
  kerala: { icon: "pin", says: "നാട്ടിൽ നിന്ന് നേരെ ഇറങ്ങാം." },
  snow: { icon: "cold", says: "Jacket എടുത്തോ. മഞ്ഞ് കാത്തിരിക്കുന്നു!" },
  abroad: { icon: "flight", says: "Passport എവിടെ? എടുത്ത് വെച്ചോ." },
};
const ANY = "ഞാൻ ഒരു idea പറയട്ടെ?";

/** A random trip from the pool, other than the one showing. */
function another(from: Pick[], not: string) {
  const rest = from.filter((p) => p.slug !== not);
  return (rest.length ? rest[Math.floor(Math.random() * rest.length)] : from[0]).slug;
}

/**
 * "Mood എന്താ?": pick a mood and Kuttan deals a trip that fits. Spinning flicks through a few cards
 * before it lands, and the one it lands on can go straight to the friends' group.
 */
export function MoodPicker({ picks, children }: { picks: Pick[]; children: ReactNode }) {
  const [mood, setMood] = useState<FilterId | null>(null);
  const [slug, setSlug] = useState(picks[0].slug);
  const [dealt, setDealt] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const timer = useRef<number>(undefined);

  useEffect(() => () => window.clearInterval(timer.current), []);

  const pool = (m: FilterId | null) => (m ? picks.filter((p) => p.tags.includes(m)) : picks);
  const pick = picks.find((p) => p.slug === slug)!;
  const moods = FILTERS.filter((f) => pool(f.id).length > 0);

  function deal(next: string) {
    setSlug(next);
    setDealt((n) => n + 1);
  }

  function choose(next: FilterId | null) {
    window.clearInterval(timer.current);
    setSpinning(false);
    setMood(next);
    deal(another(pool(next), slug));
  }

  function spin() {
    const from = pool(mood);
    track("Spin trips", { mood: mood ?? "any" });
    if (from.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      deal(another(from, slug));
      return;
    }
    window.clearInterval(timer.current);
    setSpinning(true);
    let current = slug;
    let ticks = 0;
    timer.current = window.setInterval(() => {
      const last = ++ticks === 8;
      // it never lands back on the card the spin started from
      current = another(last ? from.filter((p) => p.slug !== slug) : from, current);
      deal(current);
      if (last) {
        window.clearInterval(timer.current);
        setSpinning(false);
      }
    }, 110);
  }

  const chip = (id: FilterId | null, label: string, icon: IconName) => {
    const on = mood === id;
    return (
      <button
        key={id ?? "any"}
        type="button"
        aria-pressed={on}
        onClick={() => choose(id)}
        {...ev("Pick mood", { mood: id ?? "any" })}
        className={`inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 text-left text-sm leading-tight font-bold transition-[background-color,color,scale] duration-200 sm:gap-2 sm:px-4 sm:text-[0.9375rem] active:scale-95 ${
          on ? "bg-sun text-ink" : "bg-paper/12 text-paper hover:bg-paper/22"
        }`}
      >
        <Icon name={icon} size={18} />
        <span lang="ml">{label}</span>
      </button>
    );
  };

  return (
    <section aria-labelledby="mood-heading" className="mood grain on-dark relative overflow-hidden rounded-[32px] bg-green-deep px-5 py-7 text-paper sm:px-8 sm:py-10 md:grid md:grid-cols-[1fr_17rem] md:items-center md:gap-12">
      <div className="relative z-[2]">
        <h2 id="mood-heading" className="font-poster text-[clamp(3rem,15vw,5.5rem)] text-sun">
          Mood <Ml className="font-poster-ml normal-case">എന്താ?</Ml>
        </h2>
        <p lang="ml" className="mt-2 max-w-[30ch] text-lg leading-snug font-semibold">ഒന്ന് തൊട്ടാൽ മതി, Kuttan നിനക്ക് ഒരു trip എടുത്ത് തരും.</p>
        <div className="mt-5 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap" role="group" aria-label="Mood">
          {chip(null, "എന്തും ആവാം", "trick")}
          {moods.map((f) => chip(f.id, f.label, MOODS[f.id].icon))}
        </div>
      </div>

      <div className="relative z-[2] mx-auto mt-7 w-full max-w-[17rem] md:mt-0">
        <div className="mb-3 flex items-end gap-2">
          {children}
          <p lang="ml" className="relative mb-4 rounded-2xl rounded-bl-sm bg-paper px-4 py-2.5 text-[0.9375rem] leading-snug font-bold text-ink">
            {spinning ? "കറങ്ങുന്നു…" : mood ? MOODS[mood].says : ANY}
          </p>
        </div>
        {/* two blank cards behind, so it reads as a deck being dealt from */}
        <div className="deck relative">
          <div key={dealt} className={`relative z-[1] ${dealt ? (spinning ? "flick" : "deal") : ""}`} inert={spinning}>
            {pick.card}
          </div>
        </div>
        <p className="sr-only" aria-live="polite">
          {dealt > 0 && !spinning ? `Kuttan picked ${pick.name}` : ""}
        </p>
        <div className="mt-5 grid gap-2">
          <button type="button" onClick={spin} disabled={spinning || pool(mood).length < 2} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-sun px-3 text-[0.9375rem] font-extrabold text-ink transition-transform active:scale-95 disabled:opacity-60">
            <Icon name="replay" size={18} className={spinning ? "motion-safe:animate-spin" : ""} />
            <span lang="ml">ഒന്ന് കറക്കി നോക്ക്</span>
          </button>
          <a href={whatsappHref(pick.message, pick.url)} rel="noopener" {...ev("Share pick", { trip: pick.slug })} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-paper px-3 text-[0.9375rem] font-extrabold text-ink transition-transform active:scale-95">
            <Icon name="whatsapp" size={18} />
            Send to the gang
          </a>
        </div>
      </div>
    </section>
  );
}
