import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { Ml } from "@/components/ui/Ml";
import { HOLIDAYS, TOTALS } from "@/lib/holidays";
import { ev } from "@/lib/track";
import { HolidayBus } from "./HolidayBus";
import { NextBreak } from "./NextBreak";

/** The home page's door into the leave calendar. */
export function HolidaysBanner() {
  const spans = HOLIDAYS.breaks.map(({ start, end, name }) => ({ start, end, name }));
  return (
    <Link
      href="/holidays"
      {...ev("Holidays banner")}
      className="group grain on-dark relative block overflow-hidden rounded-[28px] text-paper shadow-[0_18px_40px_-24px_rgb(29_27_24/0.6)] transition-transform duration-300 ease-[var(--ease-out-expo)] hover:-translate-y-1"
      style={{ background: "linear-gradient(180deg, #2a2158 0%, #5a3166 100%)" }}
    >
      <div className="absolute inset-x-0 bottom-0 h-5 bg-[#33373b]" aria-hidden="true" />
      <HolidayBus className="absolute right-3 bottom-1 h-28 w-auto sm:right-6 sm:h-36" />
      <div className="relative z-[2] flex flex-col gap-1 p-5 pb-36 sm:p-6 sm:pr-64 sm:pb-9">
        <p className="font-poster text-[clamp(2rem,9vw,2.8rem)] leading-none">{HOLIDAYS.year} leave calendar</p>
        <Ml className="font-bold text-sun">
          {TOTALS.leaves} leave എടുത്താൽ {TOTALS.days}&nbsp;ദിവസം യാത്ര!
        </Ml>
        <p className="max-w-[40ch] leading-snug font-semibold">
          <NextBreak breaks={spans} fallback="Every long weekend of the year, and which day to take off." />
        </p>
        <span className="mt-2 inline-flex items-center gap-1.5 font-extrabold underline decoration-sun decoration-2 underline-offset-4">
          See the long weekends <Icon name="arrow" size={17} />
        </span>
      </div>
    </Link>
  );
}
