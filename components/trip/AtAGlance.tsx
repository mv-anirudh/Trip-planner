import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { pdfInfo } from "@/lib/pdf";
import type { Trip } from "@/lib/schema";
import { PdfLine } from "./PdfLink";

export function AtAGlance({ trip }: { trip: Trip }) {
  const pdf = pdfInfo(trip.pdf);
  return (
    <section aria-labelledby="glance">
      <SectionHeading id="glance" en="At a glance" ml="ഒറ്റനോട്ടത്തിൽ" />
      <dl className="overflow-hidden rounded-[28px] bg-paper shadow-[0_18px_40px_-28px_rgb(29_27_24/0.5)]">
        {trip.atAGlance.map((f) =>
          f.highlight ? (
            <div key={f.label} className="relative bg-sun px-5 py-5">
              <dt className="mb-2 inline-flex -rotate-2 items-center gap-1.5 rounded-md bg-ink px-2.5 py-1 font-poster text-xl text-sun">
                <Icon name="trick" size={18} /> {f.label}
              </dt>
              <dd className="text-lg leading-snug font-bold">{f.value}</dd>
            </div>
          ) : (
            <div key={f.label} className="relative border-b border-dashed border-line py-4 pr-5 pl-[4.25rem] last:border-b-0">
              <dt className="text-sm font-bold tracking-wide text-green-deep uppercase">
                <span className="absolute top-4 left-5 grid size-9 place-items-center rounded-full bg-cream text-green-deep" aria-hidden="true">
                  <Icon name={f.icon} size={19} />
                </span>
                {f.label}
              </dt>
              <dd className="mt-0.5 leading-snug">{f.value}</dd>
              {f.checked && <dd className="mt-1 text-xs font-semibold text-ink-soft">Last checked {f.checked}</dd>}
            </div>
          ),
        )}
      </dl>
      {pdf && <PdfLine pdf={pdf} from="at a glance" trip={trip.slug} />}
    </section>
  );
}
