"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";

type SMIL = SVGElement & { beginElementAt?: (offset: number) => void };

/**
 * Plays the route like the reels: when the map scrolls into view the line draws
 * itself and a vehicle rides its head (SMIL motion paths, chained leg to leg).
 * CSS does the drawing; this only sets the start signal and offers a replay.
 */
export function RoutePlayer({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  function play() {
    const el = ref.current;
    if (!el) return;
    el.removeAttribute("data-inview");
    void el.offsetWidth; // restart the CSS animations
    el.setAttribute("data-inview", "");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    try {
      (el.querySelector("animateMotion[data-first]") as SMIL | null)?.beginElementAt?.(0.25);
    } catch {
      /* no SMIL: the line still draws, just without the vehicle */
    }
  }

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      el.setAttribute("data-inview", "");
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          play();
          io.disconnect();
        }
      },
      { threshold: 0.45 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} data-reveal="route" className="absolute inset-0">
      {children}
      <button
        type="button"
        onClick={play}
        className="replay-btn no-print absolute bottom-3 left-3 z-[3] grid size-11 place-items-center rounded-full bg-paper text-ink shadow-[0_8px_18px_-8px_rgb(0_0_0/0.6)] transition-transform active:scale-90"
        aria-label="Replay the route"
      >
        <Icon name="replay" size={20} />
      </button>
    </div>
  );
}
