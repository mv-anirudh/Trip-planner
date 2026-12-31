import { Ml } from "@/components/ui/Ml";
import { routePreview } from "@/lib/geo";
import type { Trip } from "@/lib/schema";
import { DASH, PIN_LABEL, STATE_FILL } from "./RouteMap";

/** A second, still map for stops that share one pin on the main map (islands an hour apart at the end of a long crossing). */
export function RouteCloseUp({ trip }: { trip: Trip }) {
  const c = trip.route.closeUp;
  if (!c) return null;
  const stops = trip.route.stops.slice(c.fromStop - 1);
  const near = (p: [number, number]) => stops.some((s) => Math.hypot(s.lon - p[0], s.lat - p[1]) < 0.5);
  const features = trip.route.lineGeoJSON.features.filter((f) => f.geometry.coordinates.every(near));
  const pv = routePreview({ ...trip, route: { stops, approx: trip.route.approx, lineGeoJSON: { type: "FeatureCollection", features } } }, { frameAll: true });
  return (
    <figure className="mt-6">
      <figcaption className="mb-3">
        <h3 className="text-[1.4rem] leading-tight font-extrabold">{c.title}</h3>
        <p className="mt-1 max-w-[60ch] leading-snug">{c.text}</p>
      </figcaption>
      <div className="grain relative overflow-hidden rounded-[28px] bg-sky shadow-[0_18px_40px_-28px_rgb(29_27_24/0.6)]" style={{ aspectRatio: `${pv.width} / ${pv.height}` }}>
        <svg viewBox={`0 0 ${pv.width} ${pv.height}`} className="absolute inset-0 h-full w-full" role="img" aria-label={`Close-up map: ${stops.map((s) => s.name).join(", ")}`}>
          {pv.states.map((s) => (
            <path key={s.name} d={s.d} fill={STATE_FILL[s.name] ?? "#efe7d4"} stroke="#8fb06a" strokeWidth={2} strokeLinejoin="round" />
          ))}
          {pv.legs.map((l, i) => <path key={`c${i}`} d={l.d} fill="none" stroke="#fff" strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" />)}
          {pv.legs.map((l, i) => <path key={i} d={l.d} fill="none" stroke="#e2452f" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={DASH[l.mode]} />)}
        </svg>
        {pv.pins.map((p) => (
          <div key={p.nums.join()} className="absolute" style={{ left: `${p.x}%`, top: `${p.y}%` }}>
            <span className="absolute grid size-[24px] -translate-1/2 place-items-center rounded-full border-2 border-white bg-red-deep text-xs font-bold text-white tabular">{p.nums[0] + c.fromStop - 1}</span>
            {p.label && (
              <span className={`absolute flex flex-col items-center rounded-full bg-white/95 px-2.5 pt-0.5 pb-1 leading-none whitespace-nowrap ${PIN_LABEL[p.label]}`}>
                <Ml className="text-[13px] leading-[1.45] font-bold">{p.nameMl}</Ml>
                <span className="text-[11px] font-bold tracking-wide text-ink-soft uppercase">{p.name}</span>
              </span>
            )}
          </div>
        ))}
      </div>
    </figure>
  );
}
