"use client";

import { useMemo, useSyncExternalStore } from "react";
import { Icon } from "@/components/ui/Icon";

// Ticks live in localStorage when it works, and in memory when it doesn't
// (blocked storage in some in-app browsers), so the list always responds.
const memory = new Map<string, string>();
const listeners = new Set<() => void>();
function subscribe(fn: () => void) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
function read(key: string): string {
  try {
    const v = window.localStorage.getItem(key);
    if (v !== null) return v;
  } catch {
    /* storage blocked */
  }
  return memory.get(key) ?? "{}";
}
function write(key: string, value: string) {
  memory.set(key, value);
  try {
    window.localStorage.setItem(key, value);
  } catch {
    /* storage blocked: memory copy still works for this visit */
  }
  listeners.forEach((fn) => fn());
}

/** Packing list with ticks that survive a reload. Storage can be missing or blocked in in-app browsers, so every access is guarded. */
export function ChecklistCard({ items, storageKey }: { items: string[]; storageKey: string }) {
  const raw = useSyncExternalStore(subscribe, () => read(storageKey), () => "{}");
  const done = useMemo<Record<string, boolean>>(() => {
    try {
      return JSON.parse(raw);
    } catch {
      return {};
    }
  }, [raw]);

  function toggle(item: string) {
    write(storageKey, JSON.stringify({ ...done, [item]: !done[item] }));
  }

  const count = items.filter((i) => done[i]).length;
  return (
    <div>
      <p className="mb-3 text-sm font-bold text-sun" aria-live="polite">
        {count === items.length ? "All packed. Go!" : `${count} of ${items.length} packed`}
      </p>
      <ul className="flex flex-col gap-1">
        {items.map((item) => (
          <li key={item}>
            <label className="group flex min-h-11 cursor-pointer items-center gap-3 rounded-xl px-1 py-1.5 hover:bg-white/5">
              <input type="checkbox" className="peer sr-only" checked={!!done[item]} onChange={() => toggle(item)} />
              <span className="grid size-7 shrink-0 place-items-center rounded-lg border-2 border-sun/80 text-ink transition-colors peer-checked:border-sun peer-checked:bg-sun peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-sun" aria-hidden="true">
                <Icon name="check" size={18} className={done[item] ? "opacity-100" : "opacity-0"} />
              </span>
              <span className={`leading-snug transition-colors ${done[item] ? "text-paper/60 line-through decoration-sun/70" : "text-paper"}`}>{item}</span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}
