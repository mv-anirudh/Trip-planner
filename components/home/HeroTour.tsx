"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Kuttan } from "@/components/brand/Kuttan";
import { LazyScene, preloadScene } from "@/components/scenery/LazyScene";
import { HillEdge } from "@/components/scenery/HillEdge";
import { Icon } from "@/components/ui/Icon";
import { Ml } from "@/components/ui/Ml";
import { Reveal } from "@/components/ui/Reveal";
import { fitMl } from "@/lib/fit";
import type { Trip } from "@/lib/schema";
import { ev } from "@/lib/track";

export type Slide = {
  slug: string;
  name: string;
  nameMl: string;
  scene: Trip["scene"];
  sky: [string, string];
  /** "5 days · from Kochi" */
  when: string;
  price: string | null;
};

/**
 * The home hero is a tour of the trips: one at a time, each place takes over the whole screen with
 * its own sky and moving scenery. It moves on by itself (the progress bar is the clock), and can be
 * swiped, tapped along or paused. With reduced motion it stays where the visitor puts it.
 */
export function HeroTour({ slides, total, nav, opening }: { slides: Slide[]; total: number; nav: ReactNode; /** The first slide's scene, drawn on the server so it shows at once. */ opening: ReactNode }) {
  const [{ at, from }, setAt] = useState({ at: 0, from: 0 });
  const [paused, setPaused] = useState(false);
  const [holding, setHolding] = useState(false);
  const touch = useRef<number | null>(null);
  const slide = slides[at];
  const upNext = slides[(at + 1) % slides.length].scene;
  // the next scene is fetched while this one plays, once the page has settled
  useEffect(() => {
    const t = window.setTimeout(() => preloadScene(upNext), 2500);
    return () => window.clearTimeout(t);
  }, [upNext]);
  // the tea morning is the one pale sky
  const pale = slide.scene === "tea";
  const sky = (s: Slide) => `linear-gradient(180deg, ${s.sky[0]} 0%, ${s.sky[1]} 78%)`;

  const go = (next: number) => setAt({ at: (next + slides.length) % slides.length, from: at });

  return (
    <header
      className={`tour grain relative flex min-h-[max(42rem,100svh)] flex-col overflow-hidden md:min-h-[max(40rem,88svh)] ${pale ? "text-ink" : "on-dark text-paper"}`}
      style={{ background: sky(slides[from]) }}
      onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const moved = touch.current === null ? 0 : e.changedTouches[0].clientX - touch.current;
        touch.current = null;
        if (Math.abs(moved) > 50) go(at + (moved < 0 ? 1 : -1));
      }}
    >
      {/* the new sky washes in over the last one */}
      <div key={`sky-${slide.slug}`} className="tour-sky absolute inset-0" style={{ background: sky(slide) }} aria-hidden="true" />
      <Reveal key={`scene-${slide.slug}`} kind="loop" className="absolute inset-x-0 bottom-0 h-[min(54%,30rem)] md:h-[74%]">
        {at === 0 ? opening : <LazyScene scene={slide.scene} />}
      </Reveal>
      {/* keeps the words clear of the scenery */}
      <div className="absolute inset-0 md:w-3/4" style={{ background: `radial-gradient(120% 70% at 0% 18%, color-mix(in oklab, ${slide.sky[0]} 88%, transparent) 30%, transparent 75%)` }} aria-hidden="true" />
      <HillEdge />

      <div className="relative z-[3]">{nav}</div>

      <div className="relative z-[2] mx-auto w-full max-w-5xl px-5 pt-5 sm:px-6 md:pt-12">
        <h1 className="text-[clamp(1.35rem,6.2vw,2.25rem)] leading-snug font-extrabold">
          <span className="sr-only">Kuttante Koode: </span>
          <Ml>എങ്ങോട്ടാ പോകുന്നേ?</Ml>
        </h1>

        <div key={slide.slug} className="tour-name mt-1">
          <Ml className={`font-poster-ml block !leading-[1.3] ${pale ? "text-ink" : "text-sun"}`} style={{ fontSize: fitMl(slide.nameMl, "7rem") }}>
            {slide.nameMl}
          </Ml>
          <p className="font-poster text-[clamp(1.5rem,7vw,2.75rem)]">{slide.name}</p>
          <p className="tabular mt-2 text-[0.9375rem] font-bold sm:text-lg">
            {slide.when}
            {slide.price && <span className="block">From {slide.price} per person</span>}
          </p>
        </div>

        <div
          onPointerEnter={(e) => e.pointerType === "mouse" && setHolding(true)}
          onPointerLeave={() => setHolding(false)}
          onFocus={() => setHolding(true)}
          onBlur={() => setHolding(false)}
          className="mt-5 w-full max-w-md"
        >
          <div className="flex flex-wrap gap-2.5">
            <Link href="/trips" {...ev("See all trips", { from: "hero" })} className="inline-flex min-h-13 flex-1 items-center justify-center gap-2 rounded-full bg-sun px-5 font-extrabold whitespace-nowrap text-ink shadow-[0_14px_26px_-12px_rgb(0_0_0/0.65)] transition-transform hover:-translate-y-0.5 active:scale-[0.97]">
              See all {total} trips
              <Icon name="arrow" size={19} />
            </Link>
            <Link href={`/${slide.slug}`} {...ev("Open trip", { trip: slide.slug, via: "hero" })} className="inline-flex min-h-13 flex-1 items-center justify-center rounded-full bg-paper px-5 font-extrabold whitespace-nowrap text-ink shadow-[0_14px_26px_-12px_rgb(0_0_0/0.65)] transition-transform hover:-translate-y-0.5 active:scale-[0.97]">
              <Ml>ഈ plan കാണാം</Ml>
              <span className="sr-only">: {slide.name}</span>
            </Link>
          </div>

          <div className="mt-3 flex items-center gap-2">
            <div className="flex flex-1 gap-1.5" role="group" aria-label="Choose a trip to preview">
              {slides.map((s, i) => (
                <button key={s.slug} type="button" onClick={() => go(i)} aria-current={i === at} aria-label={s.name} className="group flex h-11 flex-1 items-center">
                  <span className="relative block h-1.5 w-full overflow-hidden rounded-full bg-current/30 transition-[height] group-hover:h-2.5">
                    {i < at && <span className="absolute inset-0 bg-current" />}
                    {i === at && (
                      <span
                        className="tour-clock absolute inset-0 origin-left bg-current"
                        style={{ animationPlayState: paused || holding ? "paused" : undefined } as CSSProperties}
                        onAnimationEnd={() => go(at + 1)}
                      />
                    )}
                  </span>
                </button>
              ))}
            </div>
            <button type="button" onClick={() => setPaused((p) => !p)} className="tour-pause grid size-11 shrink-0 place-items-center rounded-full hover:bg-current/10">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                {paused ? <path d="M8 5v14l11-7z" /> : <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />}
              </svg>
              <span className="sr-only">{paused ? "Play the tour" : "Pause the tour"}</span>
            </button>
          </div>
        </div>
      </div>

      <Kuttan className="pointer-events-none absolute right-2 bottom-4 z-[2] h-32 w-auto sm:right-8 sm:h-44 md:right-[8%] md:h-64" />
    </header>
  );
}
