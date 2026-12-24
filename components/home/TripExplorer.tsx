"use client";

import { useState, useSyncExternalStore, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { FILTERS, type FilterId } from "@/lib/catalog";
import { ev } from "@/lib/track";

export type Entry = { slug: string; tags: FilterId[]; /** Lower-case names of the trip and its stops, for search. */ text: string; card: ReactNode };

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
  const [query, setQuery] = useState("");
  const wanted = query.trim().toLowerCase();
  const shown = entries.filter((e) => (!active || e.tags.includes(active)) && (!wanted || e.text.includes(wanted)));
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
      <h2 className="sr-only">Find a trip</h2>
      <label htmlFor="trip-search" className="sr-only">
        Search trips by place
      </label>
      <input
        id="trip-search"
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search a place: Shimla, ഊട്ടി…"
        autoComplete="off"
        className="mb-3 min-h-12 w-full max-w-md rounded-full border-2 border-ink/30 bg-paper px-5 text-base font-semibold text-ink placeholder:text-ink-soft focus:border-ink"
      />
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
              <span lang="ml">{f.label}</span>
              <span className={`tabular text-sm ${on ? "text-sun/80" : "text-ink-soft"}`}>{count}</span>
            </button>
          );
        })}
      </div>

      <p className="mt-5 text-sm font-semibold text-ink-soft" aria-live="polite">
        {active || wanted ? `${shown.length} of ${entries.length} trips` : `${entries.length} trips`}. Budgets are estimates, per person.
      </p>

      <ul className="poster-grid mt-3">
        {shown.map((e) => (
          // its own name lets a card slide to its new spot when the filter changes
          <li key={e.slug} style={{ viewTransitionName: `trip-${e.slug}` }}>
            {e.card}
          </li>
        ))}
      </ul>
      {shown.length === 0 && (
        <div className="rounded-[28px] bg-paper p-6">
          <p className="text-xl font-extrabold">No trip matches that yet</p>
          <p className="mt-1 leading-snug text-ink-soft">Try another place, or clear the search and filters.</p>
          <button type="button" onClick={() => { setQuery(""); pick(null); }} className="mt-4 inline-flex min-h-12 items-center rounded-full bg-ink px-6 font-bold text-sun active:scale-[0.97]">
            Show all trips
          </button>
        </div>
      )}
    </>
  );
}
