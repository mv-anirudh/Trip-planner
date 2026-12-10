import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Trip } from "@/lib/schema";

/** Places to tack on when the group has more days than the plan needs. */
export function MoreDays({ trip }: { trip: Trip }) {
  if (!trip.moreDays.length) return null;
  return (
    <section aria-labelledby="more-days">
      <SectionHeading id="more-days" en="Have more days?" ml="കൂടുതൽ ദിവസം ഉണ്ടോ?" />
      <ul className="overflow-hidden rounded-[28px] bg-paper shadow-[0_18px_40px_-28px_rgb(29_27_24/0.5)]">
        {trip.moreDays.map((p) => (
          <li key={p.name} className="border-b border-dashed border-line px-5 py-4 last:border-b-0">
            <h3 className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5">
              <span className="text-xl font-extrabold">{p.name}</span>
              <span className="rounded-full bg-ink px-3 py-0.5 text-sm font-bold text-sun">{p.from}</span>
            </h3>
            <p className="mt-1.5 max-w-[60ch] leading-snug">{p.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
