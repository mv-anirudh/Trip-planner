"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { Ml } from "@/components/ui/Ml";

/**
 * A nudge for people who land on a trip from a reel: the hero fills the phone screen, so say
 * the plan is below. It shows once the hero has settled and leaves for good on the first scroll.
 * The home page uses it on phones only (`phoneOnly`), pointing at the trips below the hero.
 */
export function ScrollCue({
  target = "glance",
  label = "See the plan",
  labelMl = "താഴേക്ക്",
  phoneOnly = false,
  aboveBar = true,
}: {
  target?: string;
  label?: string;
  labelMl?: string;
  phoneOnly?: boolean;
  /** Trip pages have a sticky bar at the bottom on phones; sit above it. */
  aboveBar?: boolean;
}) {
  const [state, setState] = useState<"wait" | "show" | "gone">("wait");

  useEffect(() => {
    // Opened part-way down (a reload, or back from another page): nothing to nudge.
    const t = window.setTimeout(() => setState((s) => (s === "wait" ? (window.scrollY > 60 ? "gone" : "show") : s)), 1100);
    const onScroll = () => {
      if (window.scrollY > 60) {
        setState("gone");
        window.removeEventListener("scroll", onScroll);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <button
      type="button"
      onClick={() => document.getElementById(target)?.scrollIntoView({ block: "start" })}
      aria-hidden={state !== "show"}
      tabIndex={state === "show" ? 0 : -1}
      className={`scroll-cue no-print fixed ${aboveBar ? "bottom-[calc(5.75rem+env(safe-area-inset-bottom))]" : "bottom-[calc(1.5rem+env(safe-area-inset-bottom))]"} ${phoneOnly ? "md:hidden" : ""} left-1/2 z-40 inline-flex min-h-11 -translate-x-1/2 items-center gap-2 rounded-full bg-paper py-1.5 pr-4 pl-2 text-sm font-extrabold text-ink shadow-[0_10px_24px_-10px_rgb(0_0_0/0.6)] transition-[opacity,translate] duration-500 ease-[var(--ease-out-expo)] md:bottom-6 ${
        state === "show" ? "opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <span className="scroll-cue-arrow grid size-7 place-items-center rounded-full bg-ink text-sun">
        <Icon name="arrow" size={16} className="rotate-90" />
      </span>
      <span className="leading-none whitespace-nowrap">
        {label} <Ml className="ml-0.5 font-bold text-ink-soft">· {labelMl}</Ml>
      </span>
    </button>
  );
}
