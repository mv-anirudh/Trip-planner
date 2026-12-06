import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { pdfInfo } from "@/lib/pdf";
import type { Trip } from "@/lib/schema";
import { BudgetCalculator } from "./BudgetCalculator";
import { PdfCard } from "./PdfLink";

export function Budget({ trip }: { trip: Trip }) {
  const b = trip.budget;
  const pdf = pdfInfo(trip.pdf);
  return (
    <section aria-labelledby="budget">
      <SectionHeading id="budget" en="Budget planner" ml="ചെലവ് എത്ര?" />
      <p className="-mt-2 mb-5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-ink-soft">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-tip px-3 py-1 font-bold text-ink">
          <Icon name="warning" size={15} /> Info may change, please verify
        </span>
        {b.lastChecked && <span>Approx. prices, last checked: {b.lastChecked}.</span>}
      </p>
      {b.status === "ready" ? (
        <>
          {b.basisNote && <p className="mb-4 leading-snug">Plan it with your friends: set how many are going and switch off what you don&apos;t need. Shared costs like the jeep split again. Based on {b.basisNote.charAt(0).toLowerCase() + b.basisNote.slice(1)}.</p>}
          <BudgetCalculator budget={b} title={trip.title} path={`/${trip.slug}`} />
          {b.notes.length > 0 && (
            <ul className="mt-4 flex flex-col gap-1.5 text-sm">
              {b.notes.map((n) => (
                <li key={n} className="flex gap-2">
                  <Icon name="warning" size={16} className="mt-0.5 shrink-0 text-red-deep" /> {n}
                </li>
              ))}
            </ul>
          )}
          {pdf && <PdfCard pdf={pdf} from="budget" trip={trip.slug} />}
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
