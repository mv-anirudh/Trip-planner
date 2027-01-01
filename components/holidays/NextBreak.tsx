"use client";

import { useSyncExternalStore } from "react";
import { daysBetween, rangeLabel, todayIn } from "@/lib/dates";

const never = () => () => {};
/** Today in Kerala, or "" on the server, where the page may have been built months ago. */
const useToday = () => useSyncExternalStore(never, () => todayIn(Date.now()), () => "");

type Span = { start: string; end: string; name: string };

/** "Next: Jan 23 – 26, Republic Day. 22 days to go." Falls back to plain text until the browser knows the date. */
export function NextBreak({ breaks, fallback }: { breaks: Span[]; fallback: string }) {
  const today = useToday();
  const next = today ? breaks.find((b) => b.end >= today) : undefined;
  if (!next) return <>{fallback}</>;
  const left = daysBetween(today, next.start);
  return (
    <>
      Next: <strong className="font-extrabold text-sun">{rangeLabel(next.start, next.end)}</strong>, {next.name}.{" "}
      {left <= 0 ? "It's on now!" : left === 1 ? "Starts tomorrow." : `${left} days to go.`}
    </>
  );
}

/** Marks a break that is next or already gone. */
export function BreakStatus({ breaks, start }: { breaks: Span[]; start: string }) {
  const today = useToday();
  if (!today) return null;
  const me = breaks.find((b) => b.start === start);
  if (me && me.end < today) return <span className="rounded-full bg-line px-3 py-1 text-sm font-bold text-ink-soft">Over</span>;
  if (breaks.find((b) => b.end >= today)?.start !== start) return null;
  return <span className="rounded-full bg-green-deep px-3 py-1 text-sm font-bold text-white">Next up</span>;
}
