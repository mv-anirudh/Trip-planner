import { Ml } from "@/components/ui/Ml";
import { dayOf, MONTHS, monthOf, span, WEEKDAYS, weekday } from "@/lib/dates";
import { HOLIDAYS, holidayOn, markOn, type Mark } from "@/lib/holidays";
import { MARK } from "./marks";

/** What each colour means. */
export function CalendarKey() {
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-2 text-[0.9375rem] font-semibold">
      {(Object.keys(MARK) as Mark[]).map((m) => (
        <li key={m} className="flex items-center gap-2">
          <span className={`size-5 rounded-md ${MARK[m].cell}`} aria-hidden="true" /> {MARK[m].label}
        </li>
      ))}
      <li className="flex items-center gap-2">
        <span className="font-extrabold text-red-deep" aria-hidden="true">26</span> Sunday or public holiday
      </li>
    </ul>
  );
}

function Month({ index }: { index: number }) {
  const first = `${HOLIDAYS.year}-${String(index + 1).padStart(2, "0")}-01`;
  const last = new Date(Date.UTC(HOLIDAYS.year, index + 1, 0)).toISOString().slice(0, 10);
  const cells: (string | null)[] = [...Array<null>(weekday(first)).fill(null), ...span(first, last)];
  const weeks = Array.from({ length: Math.ceil(cells.length / 7) }, (_, w) => Array.from({ length: 7 }, (_, d) => cells[w * 7 + d] ?? null));
  const named = HOLIDAYS.holidays.filter((h) => monthOf(h.date) === index);
  return (
    <div>
      <table className="tabular w-full table-fixed border-separate border-spacing-x-0 border-spacing-y-0.5 text-center">
        <caption className="mb-1 text-left font-poster text-2xl">
          {MONTHS[index]} <span className="sr-only">{HOLIDAYS.year}</span>
        </caption>
        <thead>
          <tr>
            {WEEKDAYS.map((d) => (
              <th key={d} scope="col" className="py-1 text-xs font-bold text-ink-soft">
                <abbr title={d} className="no-underline">{d.slice(0, 2)}</abbr>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {weeks.map((week, w) => (
            <tr key={w}>
              {week.map((iso, d) => {
                if (!iso) return <td key={d} />;
                const mark = markOn(iso);
                const holiday = holidayOn(iso);
                // leave days carry their own text colour
                const red = (holiday || d === 0) && mark !== "leave" && mark !== "extra";
                // colour runs on through a break and rounds off at its ends
                const startsRun = d === 0 || !markOn(week[d - 1] ?? "");
                const endsRun = d === 6 || !markOn(week[d + 1] ?? "");
                return (
                  <td key={d} className={`h-9 font-bold ${mark ? MARK[mark].cell : ""} ${red ? "text-red-deep" : ""} ${startsRun ? "rounded-l-lg" : ""} ${endsRun ? "rounded-r-lg" : ""}`}>
                    {dayOf(iso)}
                    {(mark || holiday) && <span className="sr-only">, {[holiday?.name, mark && MARK[mark].label].filter(Boolean).join(", ")}</span>}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      {named.length > 0 ? (
        <ul className="mt-2 border-t border-line pt-2 text-sm leading-snug">
          {named.map((h) => (
            <li key={h.date} className="flex gap-2 py-0.5">
              <span className="tabular w-14 shrink-0 font-extrabold text-red-deep">
                {dayOf(h.date)} {WEEKDAYS[weekday(h.date)].slice(0, 3)}
              </span>
              <span>
                <span className="font-semibold">{h.name}{h.moon && "*"}</span> <Ml className="text-ink-soft">{h.nameMl}</Ml>
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-2 border-t border-line pt-2 text-sm text-ink-soft">No public holidays</p>
      )}
    </div>
  );
}

export function YearCalendar() {
  return (
    <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
      {MONTHS.map((m, i) => (
        <Month key={m} index={i} />
      ))}
    </div>
  );
}
