import type { CSSProperties } from "react";
import { Icon } from "@/components/ui/Icon";
import { Ml } from "@/components/ui/Ml";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { flightMap } from "@/lib/geo";
import type { Trip } from "@/lib/schema";
import { RoutePlayer } from "./RoutePlayer";

const LABEL = {
  left: "right-[10px] -translate-y-1/2",
  right: "left-[10px] -translate-y-1/2",
  above: "bottom-[9px] -translate-x-1/2",
  below: "top-[9px] -translate-x-1/2",
};

/** Flights that can replace a leg of the trip: a map of the non-stops and the Kerala connections, then the details. */
export function FlightRoutes({ trip }: { trip: Trip }) {
  const f = trip.flights;
  if (!f) return null;
  const m = flightMap(f);
  const pct = (p: { x: number; y: number }) => ({ left: `${(p.x / m.width) * 100}%`, top: `${(p.y / m.height) * 100}%` });
  return (
    <section aria-labelledby="flights">
      <SectionHeading id="flights" en="Flight routes" ml="ഫ്ലൈറ്റ് റൂട്ടുകൾ" />
      <p className="-mt-2 mb-5 max-w-[60ch] leading-snug">{f.intro}</p>

      <div className="grain relative overflow-hidden rounded-[28px] bg-sky shadow-[0_18px_40px_-28px_rgb(29_27_24/0.6)]" style={{ aspectRatio: `${m.width} / ${m.height}` }}>
        <RoutePlayer>
          <svg viewBox={`0 0 ${m.width} ${m.height}`} className="absolute inset-0 h-full w-full" role="img" aria-label={`Flight map. Non-stop to ${f.to.name} from ${f.hubs.map((h) => h.name).join(", ")}. From Kerala, one stop.`}>
            {m.land.map((s) => (
              <path key={s.name} d={s.d} fill={s.home ? "#cfe3ae" : "#efe7d4"} stroke="#c9b98f" strokeWidth={0.7} strokeLinejoin="round" />
            ))}
            {m.hubs.map((h, i) => (
              <path key={i} className="route-late" d={h.d} fill="none" stroke="#1d1b18" strokeWidth={1.7} strokeLinecap="round" strokeDasharray="5 4" style={{ "--at": `${900 + i * 160}ms` } as CSSProperties} />
            ))}
            {m.origins.map((o, i) => (
              <path key={i} className="route-late" d={o.d} fill="none" stroke="#e2452f" strokeWidth={2.4} strokeLinecap="round" style={{ "--at": `${200 + i * 120}ms` } as CSSProperties} />
            ))}
            {m.via && (
              <>
                <path className="route-late" d={m.via} fill="none" stroke="#e2452f" strokeWidth={2.8} strokeLinecap="round" style={{ "--at": "900ms" } as CSSProperties} />
                <g opacity={0} className="no-print">
                  <circle r={11} fill="#fff" stroke="#b3311d" strokeWidth={2} />
                  <Icon name="flight" x={-7} y={-7} width={14} height={14} size={14} color="#1d1b18" strokeWidth={2.2} />
                  <animateMotion id="kkflight" data-first="" path={m.trip} dur="3.4s" begin="indefinite" calcMode="paced" fill="freeze" />
                  <set attributeName="opacity" to="1" begin="kkflight.begin" />
                </g>
              </>
            )}
          </svg>
          {m.hubs.map((h, i) => (
            <Dot key={f.hubs[i].code} style={pct(h)} name={f.hubs[i].name} side={f.hubs[i].label} />
          ))}
          {m.origins.map((o, i) => (
            <Dot key={f.origins[i].code} style={pct(o)} name={i === 0 ? "Kerala" : undefined} side="left" red />
          ))}
          <Dot style={pct(m.to)} name={f.to.name} side="below" red />
        </RoutePlayer>
      </div>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm font-semibold text-ink-soft">
        <li className="flex items-center gap-2"><span className="h-[3px] w-7 rounded-full bg-red" aria-hidden="true" /> From Kerala, one stop</li>
        <li className="flex items-center gap-2"><span className="w-7 border-t-2 border-dashed border-ink" aria-hidden="true" /> Non-stop to {f.to.name}</li>
      </ul>

      <h3 className="mt-8 text-[1.4rem] leading-tight font-extrabold">From Kerala</h3>
      <ul className="mt-3 overflow-hidden rounded-[28px] bg-paper shadow-[0_18px_40px_-28px_rgb(29_27_24/0.5)]">
        {f.origins.map((o) => (
          <li key={o.code} className="border-b border-dashed border-line px-5 py-4 last:border-b-0">
            <h4 className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5">
              <span className="text-xl leading-tight font-extrabold">
                {o.name} <Ml className="text-base font-bold text-green-deep">· {o.nameMl}</Ml>
              </span>
              <span className="rounded-full bg-ink px-3 py-0.5 text-sm font-bold text-sun tabular">{o.fare}</span>
            </h4>
            <p className="mt-1.5 max-w-[60ch] leading-snug">{o.text}</p>
          </li>
        ))}
      </ul>

      <h3 className="mt-8 text-[1.4rem] leading-tight font-extrabold">Non-stop to {f.to.name}</h3>
      <dl className="mt-3 overflow-hidden rounded-[28px] bg-paper shadow-[0_18px_40px_-28px_rgb(29_27_24/0.5)]">
        {f.hubs.map((h) => (
          <div key={h.code} className="grid grid-cols-[7.5rem_1fr] gap-x-3 border-b border-dashed border-line px-5 py-3 last:border-b-0">
            <dt className="font-extrabold">{h.name}</dt>
            <dd className="leading-snug">{h.text}</dd>
          </div>
        ))}
      </dl>

      <ul className="mt-5 flex flex-col gap-1.5 pl-5">
        {f.notes.map((n) => <li key={n} className="list-disc leading-snug marker:text-orange">{n}</li>)}
      </ul>
      <p className="mt-4 text-sm text-ink-soft">
        Flights last checked {f.checked}. <strong className="text-ink">Fares are the lowest we saw for one date, one way, and change daily.</strong>
      </p>
    </section>
  );
}

function Dot({ style, name, side, red = false }: { style: CSSProperties; name?: string; side: keyof typeof LABEL; red?: boolean }) {
  return (
    <div className="absolute" style={style}>
      <span className={`absolute size-[11px] -translate-1/2 rounded-full border-2 border-white shadow ${red ? "bg-red-deep" : "bg-ink"}`} aria-hidden="true" />
      {name && <span className={`absolute rounded-full bg-white/95 px-1.5 py-0.5 text-[11px] leading-tight font-bold whitespace-nowrap ${LABEL[side]}`}>{name}</span>}
    </div>
  );
}
