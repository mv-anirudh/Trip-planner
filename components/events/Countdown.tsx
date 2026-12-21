"use client";

import { useSyncExternalStore } from "react";
import { Ml } from "@/components/ui/Ml";

// One shared one-second clock for every countdown on the page.
const listeners = new Set<() => void>();
let timer: number | undefined;
let now = 0;
function subscribe(fn: () => void) {
  listeners.add(fn);
  if (timer === undefined) {
    now = Date.now();
    timer = window.setInterval(() => {
      now = Date.now();
      listeners.forEach((l) => l());
    }, 1000);
  }
  return () => {
    listeners.delete(fn);
    if (!listeners.size) {
      window.clearInterval(timer);
      timer = undefined;
    }
  };
}
const getNow = () => now || Date.now();
/** On the server, and before hydration, there is no "now": the countdown shows its date instead. */
const getServerNow = () => 0;

export function useNow() {
  return useSyncExternalStore(subscribe, getNow, getServerNow);
}

export type Phase = "before" | "night" | "over";
export function phaseAt(t: number, countdownTo: string, endsAt: string): Phase {
  if (t < Date.parse(countdownTo)) return "before";
  return t < Date.parse(endsAt) ? "night" : "over";
}

const pad = (n: number) => String(n).padStart(2, "0");

/** Days, hours, minutes and seconds to midnight; "Happy New Year" once it's passed. */
export function Countdown({ to, endsAt, label }: { to: string; endsAt: string; label: string }) {
  const t = useNow();
  if (!t) {
    return (
      <p className="text-lg font-bold text-paper/90">
        Countdown to midnight, <span className="text-sun">Dec 31</span>
      </p>
    );
  }
  const phase = phaseAt(t, to, endsAt);
  if (phase === "night") {
    return (
      <p className="font-poster text-[clamp(2.2rem,9vw,3.4rem)] text-sun" role="status">
        Happy New Year {label}
        <Ml className="font-poster-ml mt-1 block text-xl normal-case text-paper">പുതുവത്സരാശംസകൾ!</Ml>
      </p>
    );
  }
  if (phase === "over") {
    return (
      <p className="max-w-[34ch] text-lg leading-snug font-bold text-paper/90" role="status">
        This one&apos;s over. The plans stay here for reference, and the next guide will be on the home page.
      </p>
    );
  }
  const left = Math.max(0, Math.floor((Date.parse(to) - t) / 1000));
  const parts = [
    { v: Math.floor(left / 86400), unit: "days" },
    { v: Math.floor((left % 86400) / 3600), unit: "hrs" },
    { v: Math.floor((left % 3600) / 60), unit: "min" },
    { v: left % 60, unit: "sec" },
  ];
  const days = parts[0].v;
  return (
    <div>
      <p className="sr-only">
        {days} {days === 1 ? "day" : "days"} {parts[1].v} hours to midnight
      </p>
      <p className="mb-2 text-sm font-extrabold tracking-wide text-sun uppercase" aria-hidden="true">
        Till midnight
      </p>
      <div className="flex items-end gap-2 sm:gap-3" aria-hidden="true">
        {parts.map((p, i) => (
          <div key={p.unit} className="flex items-end gap-2 sm:gap-3">
            {i > 0 && <span className="pb-5 font-poster text-3xl text-paper/40">:</span>}
            <span className="flex flex-col items-center">
              <span className="font-poster tabular overflow-hidden text-[clamp(2.6rem,12vw,4rem)] leading-none text-paper">
                {/* a new key on each change rolls the new number in */}
                <span key={p.v} className="countdown-digit">{pad(p.v)}</span>
              </span>
              <span className="mt-1 text-xs font-bold tracking-wider text-paper/70 uppercase">{p.unit}</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
