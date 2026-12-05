"use client";

import { useRef, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { ev } from "@/lib/track";

export type Filter = { id: string; label: string; count: number };

/**
 * Quick filters over the server-rendered trip list. Each <li> carries data-tags; picking a
 * filter hides the rest, and the pile reflows with a view transition where the browser has one.
 */
export function TripFilter({ filters, total, children }: { filters: Filter[]; total: number; children: ReactNode }) {
  const [active, setActive] = useState<string | null>(null);
  const listRef = useRef<HTMLDivElement>(null);

  function apply(next: string | null) {
    const run = () => {
      flushSync(() => setActive(next));
      listRef.current?.querySelectorAll<HTMLLIElement>("li[data-tags]").forEach((li) => {
        li.hidden = next !== null && !li.dataset.tags!.split(" ").includes(next);
      });
    };
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!still && "startViewTransition" in document) document.startViewTransition(run);
    else run();
  }

  const shown = active ? filters.find((f) => f.id === active)?.count ?? total : total;

  return (
    <>
      {filters.length > 0 && (
        <div className="mb-6 flex flex-wrap items-center gap-2" role="group" aria-label="Filter the trips">
          {[{ id: null, label: "All", count: total }, ...filters].map((f) => {
            const on = active === f.id;
            return (
              <button
                key={f.id ?? "all"}
                type="button"
                aria-pressed={on}
                onClick={() => apply(f.id)}
                {...(f.id ? ev("Filter trips", { filter: f.id }) : {})}
                className={`inline-flex min-h-11 items-center gap-2 rounded-full border-2 px-4 text-[0.9375rem] font-bold transition-colors duration-200 ${
                  on ? "border-ink bg-ink text-sun" : "border-line bg-paper text-ink hover:border-ink"
                }`}
              >
                {f.label}
                <span className={`tabular text-sm ${on ? "text-sun/80" : "text-ink-soft"}`}>{f.count}</span>
              </button>
            );
          })}
        </div>
      )}
      <p className="sr-only" aria-live="polite">
        {active ? `Showing ${shown} of ${total} trips` : ""}
      </p>
      <div ref={listRef}>{children}</div>
    </>
  );
}
