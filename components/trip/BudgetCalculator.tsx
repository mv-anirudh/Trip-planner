"use client";

import { useSyncExternalStore, type CSSProperties } from "react";
import { Icon } from "@/components/ui/Icon";
import { useCountUp } from "@/components/ui/useCountUp";
import { formatRange, itemId, perPerson, readPlan, roundTo, rupees, total, vehiclesFor, writePlan, type Plan } from "@/lib/budget";
import type { BudgetT } from "@/lib/schema";
import { whatsappHref } from "@/lib/share";
import { ev, track } from "@/lib/track";

// The plan lives in the page URL (?people=6&skip=fuel), so "send to the group" opens the same plan.
const listeners = new Set<() => void>();
function subscribe(fn: () => void) {
  listeners.add(fn);
  window.addEventListener("popstate", fn);
  return () => {
    listeners.delete(fn);
    window.removeEventListener("popstate", fn);
  };
}
const getSearch = () => window.location.search;
const getServerSearch = () => "";
const noop = () => () => {};
const getOrigin = () => window.location.origin;

/** Faces drawn in the "who's going" row; bigger groups get a "+N" chip after them. */
const MAX_FACES = 6;
const FACES = ["#1e7a52", "#f2a33a", "#e2452f", "#2f6f73", "#b3311d", "#165e3f", "#d4573b", "#4d7fb6"];

export function BudgetCalculator({ budget, title, path }: { budget: BudgetT; title: string; path: string }) {
  const defaults = { group: budget.groupDefault };
  const search = useSyncExternalStore(subscribe, getSearch, getServerSearch);
  const plan = readPlan(search, defaults);
  const { group, stay } = plan;
  const skipped = new Set(plan.skip);

  function update(next: Partial<Plan>) {
    const merged = { ...plan, ...next };
    try {
      window.history.replaceState(window.history.state, "", window.location.pathname + writePlan(window.location.search, merged, defaults) + window.location.hash);
    } catch {
      /* some in-app browsers block history edits; the page just won't remember */
    }
    listeners.forEach((fn) => fn());
  }

  const active = budget.items.filter((it) => !skipped.has(itemId(it.label)));
  const mid = budget.midRange;
  const each = stay === "mid" && mid ? mid : total(active, group);
  const minShown = useCountUp(roundTo(each.min, 100));
  const maxShown = useCountUp(roundTo(each.max, 100));
  const skippedLabels = budget.items.filter((it) => skipped.has(itemId(it.label))).map((it) => it.label);

  const shareText = [
    `${title}: budget plan`,
    `${group} പേർ · ${stay === "mid" ? "Mid-range" : "Budget"} stay`,
    `ഒരാൾക്ക് ≈ ₹${rupees(roundTo(each.min, 100))}–${rupees(roundTo(each.max, 100))}`,
    `മൊത്തം ≈ ₹${rupees(roundTo(each.min * group, 100))}–${rupees(roundTo(each.max * group, 100))}`,
    ...(skippedLabels.length && stay !== "mid" ? [`ഒഴിവാക്കിയത്: ${skippedLabels.join(", ")}`] : []),
  ].join("\n");
  const origin = useSyncExternalStore(noop, getOrigin, getServerSearch);
  const shareUrl = origin + path + writePlan("", plan, defaults) + "#budget";

  return (
    <div className="overflow-hidden rounded-[28px] bg-paper shadow-[0_18px_40px_-28px_rgb(29_27_24/0.5)]">
      {/* who's going */}
      <div className="flex flex-col gap-5 p-5">
        <fieldset className="min-w-0">
          <legend className="mb-2.5 text-sm font-bold tracking-wide text-green-deep uppercase">Who&apos;s going?</legend>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => update({ group: Math.max(1, group - 1) })}
              disabled={group <= 1}
              className="grid size-11 shrink-0 place-items-center rounded-full bg-cream text-ink transition-[transform,background-color] hover:bg-line active:scale-90 disabled:opacity-35"
              aria-label="One person fewer"
            >
              <Icon name="minus" />
            </button>
            <div className="flex min-w-0 flex-1 flex-col items-center gap-1.5">
              <span className="flex h-9 items-center" aria-hidden="true">
                {Array.from({ length: Math.min(group, MAX_FACES) }, (_, i) => (
                  <span
                    key={i}
                    className="face -ml-2 grid size-9 place-items-center rounded-full border-[3px] border-paper text-[10px] font-extrabold text-white first:ml-0"
                    style={{ background: FACES[i % FACES.length], zIndex: group - i } as CSSProperties}
                  >
                    {i === 0 ? "You" : ""}
                  </span>
                ))}
                {group > MAX_FACES && (
                  <span className="-ml-2 grid h-9 min-w-9 place-items-center rounded-full border-[3px] border-paper bg-ink px-1.5 text-[11px] font-extrabold text-sun tabular">
                    +{group - MAX_FACES}
                  </span>
                )}
              </span>
              <span className="text-[0.9375rem] font-bold" aria-live="polite">
                {group === 1 ? "Just you" : `You + ${group - 1} ${group === 2 ? "friend" : "friends"}`}
              </span>
            </div>
            <button
              type="button"
              onClick={() => update({ group: group + 1 })}
              className="grid size-11 shrink-0 place-items-center rounded-full bg-ink text-sun transition-transform active:scale-90 disabled:opacity-35"
              aria-label="One more person"
            >
              <Icon name="plus" />
            </button>
          </div>
        </fieldset>

        {mid && (
          <fieldset>
            <legend className="mb-2 text-sm font-bold tracking-wide text-green-deep uppercase">Stay type</legend>
            <div className="relative grid grid-cols-2 rounded-full bg-cream p-1">
              <span
                className="absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-full bg-ink transition-transform duration-300 ease-[var(--ease-out-expo)]"
                style={{ transform: stay === "mid" ? "translateX(100%)" : "none" }}
                aria-hidden="true"
              />
              {(["budget", "mid"] as const).map((v) => (
                <label key={v} className={`relative z-[1] flex min-h-11 cursor-pointer items-center justify-center rounded-full font-bold transition-colors has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-ink ${stay === v ? "text-sun" : "text-ink"}`}>
                  <input type="radio" name="stay" value={v} checked={stay === v} onChange={() => update({ stay: v })} className="sr-only" />
                  {v === "budget" ? "Budget" : "Mid-range"}
                </label>
              ))}
            </div>
          </fieldset>
        )}
      </div>

      {/* the lines: tap to leave one out */}
      {stay === "budget" ? (
        <div className="border-t border-dashed border-line">
          <p className="px-5 pt-4 pb-1 text-sm font-semibold text-ink-soft">Tap a line to leave it out of your plan.</p>
          <ul>
            {budget.items.map((it) => {
              const id = itemId(it.label);
              const on = !skipped.has(id);
              const r = perPerson(it, group);
              const n = vehiclesFor(it, group);
              const unit = it.unit === "room" ? `${n} room${n > 1 ? "s" : ""}${it.capacity ? ` for ${it.capacity}` : ""}` : `${n} × ${it.capacity ? `${it.capacity}-seater` : "vehicle"}`;
              const split = it.basis === "perGroup" ? `split ${group} ways` : it.basis === "perVehicle" ? (group === 1 ? `${unit} · all yours` : `${unit} · split ${group} ways`) : null;
              return (
                <li key={id}>
                  <label className="group flex cursor-pointer items-start gap-3.5 px-5 py-3 transition-colors hover:bg-cream/60">
                    <input
                      type="checkbox"
                      className="peer sr-only"
                      checked={on}
                      onChange={() => {
                        if (on) track("Budget line off", { item: it.label });
                        update({ skip: on ? [...plan.skip, id] : plan.skip.filter((s) => s !== id) });
                      }}
                    />
                    <span
                      className="relative mt-0.5 h-7 w-12 shrink-0 rounded-full bg-line transition-colors duration-200 peer-checked:bg-green peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink"
                      aria-hidden="true"
                    >
                      <span className={`absolute top-1 left-1 size-5 rounded-full bg-white shadow-sm transition-transform duration-250 ease-[var(--ease-out-expo)] ${on ? "translate-x-5" : ""}`} />
                    </span>
                    <span className={`min-w-0 flex-1 transition-opacity duration-200 ${on ? "" : "opacity-45"}`}>
                      <span className={`block font-bold ${on ? "" : "line-through decoration-2"}`}>{it.label}</span>
                      {it.estimate && (
                        <span className="my-1 inline-flex items-center gap-1 rounded-full bg-tip px-2 py-0.5 text-xs font-extrabold tracking-wide whitespace-nowrap text-ink uppercase">
                          <Icon name="warning" size={13} /> Rough estimate
                        </span>
                      )}
                      {it.detail && <span className="block text-sm leading-snug text-ink-soft">{it.detail}</span>}
                      {it.checked && <span className="block text-xs font-semibold text-ink-soft">Last checked {it.checked}</span>}
                      {split && on && <span className="block text-sm font-semibold text-green-deep">{split}</span>}
                    </span>
                    <span className={`pt-0.5 text-right font-bold whitespace-nowrap tabular transition-opacity duration-200 ${on ? "" : "opacity-45"}`}>
                      {on ? formatRange(r) : <span className="text-sm font-semibold">skipped</span>}
                    </span>
                  </label>
                </li>
              );
            })}
          </ul>
        </div>
      ) : (
        mid && <p className="border-t border-dashed border-line px-5 py-4 leading-snug">{mid.note}</p>
      )}

      {/* the answer */}
      <div className="on-dark bg-ink px-5 pt-5 pb-5 text-paper">
        <p className="text-sm font-bold tracking-wide text-paper/80 uppercase">Each of you pays about</p>
        <p className="mt-1 font-poster text-[clamp(2.5rem,12vw,3.5rem)] leading-none whitespace-nowrap text-sun tabular" aria-live="polite">
          ₹{rupees(roundTo(minShown, 100))}–{rupees(roundTo(maxShown, 100))}
        </p>
        <div className="mt-2 flex items-baseline justify-between gap-3 text-sm font-semibold text-paper/80">
          <span>The whole group of {group}</span>
          <span className="tabular">≈ ₹{rupees(roundTo(each.min * group, 100))}–{rupees(roundTo(each.max * group, 100))}</span>
        </div>
        {skippedLabels.length > 0 && stay === "budget" && (
          <p className="mt-3 flex flex-wrap items-center gap-x-2 text-sm text-paper/80">
            <span>Left out: {skippedLabels.join(", ")}.</span>
            <button type="button" onClick={() => update({ skip: [] })} className="min-h-11 font-bold text-sun underline underline-offset-4">
              Add everything back
            </button>
          </p>
        )}
        <a
          href={whatsappHref(shareText, shareUrl)}
          {...ev("Send budget to group", { people: group })}
          className="mt-4 flex min-h-12 items-center justify-center gap-2 rounded-full bg-sun px-5 font-extrabold text-ink transition-transform active:scale-[0.97]"
        >
          <Icon name="whatsapp" /> Send to the group
        </a>
      </div>
    </div>
  );
}
