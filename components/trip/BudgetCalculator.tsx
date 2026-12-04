"use client";

import { useId, useState } from "react";
import { formatRange, perPerson, roundTo, total } from "@/lib/budget";
import type { BudgetT } from "@/lib/schema";

const inr = new Intl.NumberFormat("en-IN");

/** Per-person budget that recalculates for group size and stay type. */
export function BudgetCalculator({ budget }: { budget: BudgetT }) {
  const [group, setGroup] = useState(budget.groupDefault);
  const [stay, setStay] = useState<"budget" | "mid">("budget");
  const id = useId();
  const sum = total(budget.items, group);
  const mid = budget.midRange;

  return (
    <div className="overflow-hidden rounded-[28px] bg-paper shadow-[0_18px_40px_-28px_rgb(29_27_24/0.5)]">
      <div className="flex flex-col gap-4 p-5">
        <Segmented
          legend="Group size"
          name={`${id}-group`}
          value={String(group)}
          onChange={(v) => setGroup(Number(v))}
          options={budget.groupOptions.map((n) => ({ value: String(n), label: `${n} people` }))}
        />
        {mid && (
          <Segmented
            legend="Stay type"
            name={`${id}-stay`}
            value={stay}
            onChange={(v) => setStay(v as "budget" | "mid")}
            options={[
              { value: "budget", label: "Budget" },
              { value: "mid", label: "Mid-range" },
            ]}
          />
        )}
      </div>

      {stay === "budget" ? (
        <table className="w-full border-collapse text-left">
          <caption className="sr-only">Approximate cost per person for {group} people</caption>
          <thead className="sr-only">
            <tr>
              <th scope="col">Item</th>
              <th scope="col">Per person</th>
            </tr>
          </thead>
          <tbody>
            {budget.items.map((it) => {
              const r = perPerson(it, group);
              const shared = it.basis !== "perPerson";
              return (
                <tr key={it.label} className="border-t border-dashed border-line align-top">
                  <th scope="row" className="py-3 pr-2 pl-5 font-normal">
                    <span className="block font-bold">{it.label}</span>
                    {it.detail && <span className="block text-sm leading-snug text-ink-soft">{it.detail}</span>}
                    {shared && <span className="block text-sm font-semibold text-green-deep">Split between {group}</span>}
                  </th>
                  <td className="py-3 pr-5 pl-2 text-right font-bold whitespace-nowrap tabular">{formatRange(r)}</td>
                </tr>
              );
            })}
          </tbody>
          <tfoot>
            <tr className="text-sun">
              <th scope="row" className="bg-ink py-4 pl-5 font-poster text-2xl">Total</th>
              <td className="bg-ink py-4 pr-5 text-right whitespace-nowrap">
                <span key={group} className="pop inline-block font-poster text-[1.75rem] tabular" style={{ animationDelay: "0ms" }}>
                  ≈ {formatRange(sum, 100)}
                </span>
                <span className="block text-xs font-bold text-paper/80">per person</span>
              </td>
            </tr>
          </tfoot>
        </table>
      ) : (
        mid && (
          <div className="border-t border-dashed border-line">
            <p className="px-5 py-4 leading-snug">{mid.note}</p>
            <div className="flex items-end justify-between bg-ink px-5 py-4 text-sun">
              <span className="font-poster text-2xl">Total</span>
              <span className="text-right">
                <span className="block font-poster text-[1.75rem] tabular">
                  ≈ ₹{inr.format(roundTo(mid.min, 100))}–{inr.format(roundTo(mid.max, 100))}
                </span>
                <span className="block text-xs font-bold text-paper/80">per person</span>
              </span>
            </div>
          </div>
        )
      )}
    </div>
  );
}

function Segmented({
  legend,
  name,
  value,
  onChange,
  options,
}: {
  legend: string;
  name: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-bold tracking-wide text-green-deep uppercase">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <label
            key={o.value}
            className="relative inline-flex min-h-11 cursor-pointer items-center rounded-full bg-cream px-4 font-bold text-ink transition-colors has-checked:bg-ink has-checked:text-sun has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-ink"
          >
            <input type="radio" name={name} value={o.value} checked={value === o.value} onChange={() => onChange(o.value)} className="sr-only" />
            {o.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
