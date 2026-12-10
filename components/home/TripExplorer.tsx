"use client";

import { useState, useSyncExternalStore, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { FILTERS, type FilterId } from "@/lib/catalog";
import { ev } from "@/lib/track";

export type Entry = { slug: string; tags: FilterId[]; card: ReactNode };

const noChange = () => () => {};

/**
 * Filters over every trip. The cards are rendered on the server; this only decides which ones show.
 * The filter is kept in the address, so Back returns to the same list.
 */
export function TripExplorer({ entries }: { entries: Entry[] }) {
  // the server (and the first paint) sees no filter; the browser then reads it from the address
  const address = useSyncExternalStore(noChange, () => window.location.search, () => "");
  const [chosen, setChosen] = useState<{ filter: FilterId | null } | null>(null);
  const filter = chosen ? chosen.filter : new URLSearchParams(address).get("filter");

  const active = FILTERS.find((f) => f.id === filter)?.id ?? null;
  const shown = active ? entries.filter((e) => e.tags.includes(active)) : entries;
  const offered = FILTERS.filter((f) => entries.some((e) => e.tags.includes(f.id)));

  function pick(next: FilterId | null) {
    const run = () =>
      flushSync(() => {
        setChosen({ filter: next });
        window.history.replaceState(null, "", next ? `?filter=${next}` : window.location.pathname);
      });
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!still && "startViewTransition" in document) document.startViewTransition(run);
    else run();
  }

  return (
    <>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter the trips">
        {[{ id: null, label: "All" }, ...offered].map((f) => {
          const on = active === f.id;
          const count = f.id ? entries.filter((e) => e.tags.includes(f.id)).length : entries.length;
          return (
            <button
              key={f.id ?? "all"}
              type="button"
              aria-pressed={on}
              onClick={() => pick(f.id)}
              {...(f.id ? ev("Filter trips", { filter: f.id }) : {})}
              className={`inline-flex min-h-11 items-center gap-1.5 rounded-full border-2 px-3.5 text-[0.9375rem] font-bold whitespace-nowrap transition-colors duration-200 ${
                on ? "border-ink bg-ink text-sun" : "border-ink/30 bg-paper text-ink hover:border-ink"
              }`}
            >
              {f.label}
              <span className={`tabular text-sm ${on ? "text-sun/80" : "text-ink-soft"}`}>{count}</span>
            </button>
          );
        })}
      </div>

      <p className="mt-5 text-sm font-semibold text-ink-soft" aria-live="polite">
        {active ? `${shown.length} of ${entries.length} trips` : `${entries.length} trips`}. Budgets are estimates, per person.
      </p>

      <ul className="poster-grid mt-3">
        {shown.map((e) => (
          // its own name lets a card slide to its new spot when the filter changes
          <li key={e.slug} style={{ viewTransitionName: `trip-${e.slug}` }}>
            {e.card}
          </li>
        ))}
      </ul>
    </>
  );
}
