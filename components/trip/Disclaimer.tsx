import Link from "next/link";
import type { Trip } from "@/lib/schema";

export function Disclaimer({ trip }: { trip: Trip }) {
  return (
    <div className="text-[0.8125rem] leading-relaxed text-ink-soft">
      <p>
        This is a researched sample itinerary for planning reference only; we haven&apos;t travelled it ourselves. Prices, timings, road access and closures change with season and weather. Verify with official sources before you travel.
        Travel at your own risk. See the{" "}
        <Link href="/terms" className="font-bold text-green-deep hover:text-green">terms of use</Link>.
      </p>
      <p className="mt-1.5">
        Info last checked: {trip.infoChecked}
        {trip.budget.lastChecked ? ` · Prices last checked: ${trip.budget.lastChecked}` : ""}.
      </p>
      {trip.sources.length > 0 && (
        <p className="mt-1.5">
          Sources:{" "}
          {trip.sources.map((s, i) => (
            <span key={s.url}>
              {i > 0 && ", "}
              <a href={s.url} rel="noopener" className="font-bold text-green-deep hover:text-green">{s.title}</a>
            </span>
          ))}
        </p>
      )}
    </div>
  );
}
