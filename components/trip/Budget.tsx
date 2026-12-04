import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Trip } from "@/lib/schema";
import { BudgetCalculator } from "./BudgetCalculator";

export function Budget({ trip }: { trip: Trip }) {
  const b = trip.budget;
  return (
    <section aria-labelledby="budget">
      <SectionHeading id="budget" en="Budget" ml="ചെലവ്" />
      <p className="-mt-2 mb-5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-ink-soft">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-tip px-3 py-1 font-bold text-ink">
          <Icon name="warning" size={15} /> Info may change, please verify
        </span>
        {b.lastChecked && <span>Approx. prices, last checked: {b.lastChecked}.</span>}
      </p>
      {b.status === "ready" ? (
        <>
          {b.basisNote && <p className="mb-4 leading-snug">Per person, for {b.basisNote.charAt(0).toLowerCase() + b.basisNote.slice(1)}. Change the group size and the shared costs split again.</p>}
          <BudgetCalculator budget={b} />
          {b.notes.length > 0 && (
            <ul className="mt-4 flex flex-col gap-1.5 text-sm">
              {b.notes.map((n) => (
                <li key={n} className="flex gap-2">
                  <Icon name="warning" size={16} className="mt-0.5 shrink-0 text-red-deep" /> {n}
                </li>
              ))}
            </ul>
          )}
        </>
      ) : (
        <div className="rounded-[28px] bg-paper p-6">
          <p className="font-poster text-3xl">Budget coming soon</p>
          <p className="mt-2 leading-snug text-ink-soft">The line-by-line costs for this trip are still being checked. Follow the reels to catch the update.</p>
        </div>
      )}
    </section>
  );
}
