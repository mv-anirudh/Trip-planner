import { Icon, type IconName } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Trip } from "@/lib/schema";
import { ChecklistCard } from "./ChecklistCard";

export function ListCard({ icon, title, items, tint }: { icon: IconName; title: string; items: string[]; tint: string }) {
  return (
    <div className="rounded-[28px] bg-paper p-5 shadow-[0_18px_40px_-30px_rgb(29_27_24/0.5)]">
      <h3 className="mb-3 flex items-center gap-2.5 text-xl font-extrabold">
        <span className={`grid size-10 place-items-center rounded-full ${tint}`} aria-hidden="true">
          <Icon name={icon} size={20} />
        </span>
        {title}
      </h3>
      <ul className="flex flex-col gap-2">
        {items.map((t) => (
          <li key={t} className="flex gap-2.5 leading-snug">
            <span className="mt-[0.55em] size-1.5 shrink-0 rounded-full bg-orange" aria-hidden="true" />
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function BeforeYouGo({ trip }: { trip: Trip }) {
  const b = trip.beforeYouGo;
  return (
    <section aria-labelledby="before">
      <SectionHeading id="before" en="Before you go" ml="പോകും മുമ്പ്" />
      <div className="grid gap-4 md:grid-cols-2">
        {b.book.length > 0 && <ListCard icon="ticket" title="Book & confirm" items={b.book} tint="bg-sun text-ink" />}
        {b.money.length > 0 && <ListCard icon="wallet" title="Money & network" items={b.money} tint="bg-green text-white" />}
        {b.packing.length > 0 && (
          <div className="grain on-dark rounded-[28px] bg-ink p-5 text-paper md:row-span-2">
            <h3 className="mb-1 flex items-center gap-2.5 text-xl font-extrabold">
              <span className="grid size-10 place-items-center rounded-full bg-sun text-ink" aria-hidden="true">
                <Icon name="bag" size={20} />
              </span>
              Packing checklist
            </h3>
            <ChecklistCard items={b.packing} storageKey={`kk:packing:${trip.slug}`} />
          </div>
        )}
        {b.safety.length > 0 && <ListCard icon="shield" title="Stay safe" items={b.safety} tint="bg-red-deep text-white" />}
      </div>
    </section>
  );
}
