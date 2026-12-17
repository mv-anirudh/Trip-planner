import type { CSSProperties } from "react";
import { Icon } from "@/components/ui/Icon";
import { Ml } from "@/components/ui/Ml";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { dayLabel, dayStamp } from "@/lib/words";
import type { Trip } from "@/lib/schema";
import { Callout } from "./Callout";

const STAMP_TILT = [-3, 2, -2, 3];

/** The dotted route from the logo, used as the timeline's spine. */
const SPINE: CSSProperties = {
  backgroundImage: "radial-gradient(circle, #f2a33a 2.6px, transparent 3px)",
  backgroundSize: "6px 13px",
  backgroundRepeat: "repeat-y",
  backgroundPosition: "center top",
};

export function DayTimeline({ trip }: { trip: Trip }) {
  return (
    <section aria-labelledby="days">
      <SectionHeading id="days" en="Day by day" ml="ദിവസം തോറും" />
      <p className="-mt-2 mb-7 text-sm text-ink-soft">
        Timings and road info last checked {trip.infoChecked}. <strong className="text-ink">Info may change, please verify.</strong>
      </p>
      <ol className="flex flex-col gap-12">
        {trip.days.map((d, di) => (
          <li key={String(d.day)}>
            <Reveal as="article" kind="stamp" aria-labelledby={`day-${di}`}>
              <div
                className="stamp inline-block rounded-md bg-ink px-4 pt-1.5 pb-1 font-poster text-[2.6rem] text-sun shadow-[0_10px_20px_-10px_rgb(0_0_0/0.55)]"
                style={{ "--tilt": `${STAMP_TILT[di % 4]}deg`, transform: `rotate(${STAMP_TILT[di % 4]}deg)` } as CSSProperties}
                aria-hidden="true"
              >
                {dayStamp(d.day)}
              </div>
              <h3 id={`day-${di}`} className="mt-4 text-[1.4rem] leading-tight font-extrabold">
                <span className="sr-only">{dayLabel(d.day)}: </span>
                {d.title}
              </h3>

              {d.note && (
                <div className="mt-4 rounded-2xl bg-tip px-4 py-3.5">
                  <p className="leading-snug">
                    <strong className="mr-1.5 text-sm font-extrabold tracking-wide text-ink uppercase">Before you fly</strong>
                    {d.note.text}
                  </p>
                  {d.note.checked && <p className="mt-1.5 text-xs font-semibold text-ink-soft">Last checked {d.note.checked}</p>}
                </div>
              )}

              <ol className="relative mt-4 flex flex-col gap-3.5 pl-8">
                <span className="absolute top-2 bottom-2 left-[9px] w-[6px] opacity-30" style={SPINE} aria-hidden="true" />
                <span className="spine-fill absolute top-2 bottom-2 left-[9px] w-[6px]" style={SPINE} aria-hidden="true" />
                {d.steps.map((s, si) => (
                  <li key={si} className="relative">
                    <span className="step-node absolute top-[0.42em] -left-8 size-[18px] rounded-full border-[3px] border-orange bg-cream" aria-hidden="true" />
                    {s.time && <span className="block text-sm font-extrabold text-red-deep tabular">{s.time}</span>}
                    <span className="leading-snug">{s.text}</span>
                  </li>
                ))}
              </ol>

              {d.cards.map((c) => (
                <div key={c.title} className="mt-5 rounded-[24px] bg-paper px-5 py-4 shadow-[0_18px_40px_-28px_rgb(29_27_24/0.5)]">
                  <h4 className="text-lg leading-tight font-extrabold">{c.title}</h4>
                  <ul className="mt-2.5 flex flex-col gap-1.5 pl-5">
                    {c.points.map((pt) => <li key={pt} className="list-disc leading-snug marker:text-orange">{pt}</li>)}
                  </ul>
                  {c.checked && <p className="mt-2.5 text-xs font-semibold text-ink-soft">Last checked {c.checked}</p>}
                </div>
              ))}

              {(d.tips.length > 0 || d.warnings.length > 0) && (
                <div className="mt-5 flex flex-col gap-2.5">
                  {d.tips.map((t) => <Callout key={t} kind="tip">{t}</Callout>)}
                  {d.warnings.map((w) => <Callout key={w} kind="warning">{w}</Callout>)}
                </div>
              )}

              {d.night && (
                <p className="mt-5">
                  <span className="inline-flex min-h-10 items-start gap-2 rounded-[20px] bg-ink px-4 py-2 font-bold text-paper">
                    <Icon name="moon" size={17} className="mt-[0.2em] shrink-0 text-sun" />
                    <span>
                      Night: {d.night.name} {d.night.nameMl && <Ml className="font-semibold whitespace-nowrap text-paper/80">· {d.night.nameMl}</Ml>}
                    </span>
                  </span>
                </p>
              )}
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
