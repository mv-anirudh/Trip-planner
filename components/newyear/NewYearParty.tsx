"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Kuttan } from "@/components/brand/Kuttan";
import { useNow } from "@/components/events/Countdown";
import { Ml } from "@/components/ui/Ml";
import { NEW_YEAR, newYearPhase, secondsLeft } from "@/lib/newYear";
import { track } from "@/lib/track";
import { SHOW_MS, startFireworks } from "./fireworks";
import { KochiNight } from "./KochiNight";

const SEEN = "kk-newyear";
const FINAL_SECONDS = 10;
const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Once per visit for the eve, and once more for the new year itself. */
function firstTime(phase: string) {
  try {
    if (sessionStorage.getItem(SEEN) === phase) return false;
    sessionStorage.setItem(SEEN, phase);
    return true;
  } catch {
    return false; // no storage: leave it to the button rather than replay on every page
  }
}

function untilMidnight(left: number) {
  const h = Math.floor(left / 3600);
  const m = Math.floor((left % 3600) / 60);
  const two = (n: number) => String(n).padStart(2, "0");
  return `${h ? `${h}:` : ""}${two(m)}:${two(left % 60)}`;
}

export default function NewYearParty() {
  const now = useNow();
  const phase = newYearPhase(now);
  const left = secondsLeft(now);
  const [open, setOpen] = useState(false);
  const [run, setRun] = useState(0);
  const canvas = useRef<HTMLCanvasElement>(null);
  const close = useCallback(() => setOpen(false), []);
  const counting = phase === "eve" && left <= FINAL_SECONDS;

  const play = useCallback(() => {
    setOpen(true);
    setRun((n) => n + 1);
  }, []);

  // The surprise: it plays by itself a moment after the first page opens, and again when the year turns.
  useEffect(() => {
    if (!phase || calm()) return;
    // a tab opened in the background waits until someone is looking at it
    const surprise = () => {
      if (document.hidden) return;
      document.removeEventListener("visibilitychange", surprise);
      if (firstTime(phase)) play();
    };
    const id = window.setTimeout(() => {
      document.addEventListener("visibilitychange", surprise);
      surprise();
    }, phase === "day" && Date.now() - NEW_YEAR.midnight < 3000 ? 0 : 1200);
    return () => {
      window.clearTimeout(id);
      document.removeEventListener("visibilitychange", surprise);
    };
  }, [phase, play]);

  // The last ten seconds of the year bring the countdown up on whatever page is open.
  useEffect(() => {
    if (!counting || calm()) return;
    const id = window.setTimeout(() => !document.hidden && setOpen(true), 0);
    return () => window.clearTimeout(id);
  }, [counting]);

  useEffect(() => {
    if (!open || counting || !run || calm() || !canvas.current) return;
    const stop = startFireworks(canvas.current, NEW_YEAR.year);
    const id = window.setTimeout(close, SHOW_MS);
    return () => {
      stop();
      window.clearTimeout(id);
    };
  }, [open, counting, run, close]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  if (!phase) return null;
  return (
    <>
      {!open && (
        <button
          type="button"
          onClick={() => {
            track("New Year fireworks", { phase });
            play();
          }}
          aria-label="Play the New Year fireworks"
          className="ny-launch no-print fixed bottom-[calc(6rem+env(safe-area-inset-bottom))] left-4 z-40 grid size-14 place-items-center rounded-full border-2 border-sun bg-ink text-sun shadow-[0_10px_22px_-8px_rgb(0_0_0/0.6)] transition-transform hover:-translate-y-1 active:scale-95 md:bottom-6 md:left-6"
        >
          <svg viewBox="0 0 24 24" className="size-8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 2.5 15 7v7H9V7z" fill="var(--color-red)" />
            <path d="M9 7h6M12 14v7.5" />
            <path className="ny-fuse" d="m8.5 17-1.5 2M15.5 17l1.5 2M6 12.5 4 13M18 12.5l2 .5" />
          </svg>
        </button>
      )}
      {open && (
        <div className="ny-show no-print fixed inset-0 z-[55] cursor-pointer overflow-hidden text-center text-paper" onClick={close}>
          <canvas ref={canvas} className="absolute inset-0 h-full w-full" aria-hidden="true" />
          <KochiNight burning={phase === "day"} oldYear={String(Number(NEW_YEAR.year) - 1)} />
          {counting ? (
            <p className="ny-copy absolute inset-x-0 top-[13%] font-poster tabular text-[min(46svh,22rem)] text-sun" role="timer">
              <span key={left} className="ny-tick inline-block">{left}</span>
            </p>
          ) : (
            <>
              {/* the sparks draw the year; this is what shows when motion is off */}
              <p className="ny-year ny-copy absolute inset-x-0 top-[9%] font-poster text-[min(48vw,26svh)] text-sun" aria-hidden="true">{NEW_YEAR.year}</p>
              <div className="ny-words ny-copy absolute inset-x-5 top-[39%]" role="status">
                {phase === "day" ? (
                  <>
                    <p className="font-poster text-[clamp(2.4rem,10vw,4.5rem)]">Happy New Year<span className="sr-only"> {NEW_YEAR.year}</span></p>
                    <Ml className="font-poster-ml mt-2 block text-[clamp(1.4rem,6vw,2.4rem)] text-sun">പുതുവത്സരാശംസകൾ!</Ml>
                  </>
                ) : (
                  <>
                    <Ml className="font-poster-ml block text-[clamp(1.7rem,7.6vw,3.2rem)]">പുതുവർഷം വരുന്നു!</Ml>
                    <p className="mt-2 text-lg font-bold" aria-hidden="true">
                      <span className="font-poster tabular mr-2 text-4xl text-sun">{untilMidnight(left)}</span>to midnight
                    </p>
                  </>
                )}
              </div>
            </>
          )}
          <Kuttan className="ny-kuttan absolute -bottom-[3svh] left-[calc(50%-24svh)] h-[33svh] w-auto" />
          <button type="button" onClick={close} className="absolute top-4 right-4 min-h-11 rounded-full bg-paper px-5 font-bold text-ink">
            Close
          </button>
        </div>
      )}
    </>
  );
}
