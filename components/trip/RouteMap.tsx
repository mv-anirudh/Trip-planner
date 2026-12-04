import type { CSSProperties } from "react";
import { Icon } from "@/components/ui/Icon";
import { Ml } from "@/components/ui/Ml";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { routePreview } from "@/lib/geo";
import type { Trip } from "@/lib/schema";
import { RouteMapLive } from "./RouteMapLive";

const STATE_FILL: Record<string, string> = { Kerala: "#e7f0d2", "Tamil Nadu": "#f6e3c0" };

/** Static route preview drawn at build time; the live map loads only when tapped. */
export function RouteMap({ trip }: { trip: Trip }) {
  const pv = routePreview(trip);
  const hasApprox = trip.route.approx || trip.route.lineGeoJSON.features.some((f) => f.properties.approx);
  return (
    <section aria-labelledby="route">
      <SectionHeading id="route" en="Route map" ml="റൂട്ട്" />
      <RouteMapLive stops={trip.route.stops} lines={trip.route.lineGeoJSON} aspect={`${pv.width} / ${pv.height}`}>
        <Reveal kind="route" className="absolute inset-0">
          <svg viewBox={`0 0 ${pv.width} ${pv.height}`} className="absolute inset-0 h-full w-full" role="img" aria-label={`Map of the route: ${trip.route.stops.map((s) => s.name).join(", ")}`}>
            <rect width={pv.width} height={pv.height} fill="#9fd3ea" />
            {pv.states.map((s) => (
              <path key={s.name} d={s.d} fill={STATE_FILL[s.name] ?? "#efe7d4"} stroke="#c9b98f" strokeWidth={2} strokeLinejoin="round" />
            ))}
            {/* white casing, then the red route on top, drawn leg by leg */}
            {pv.legs.map((l, i) => (
              <path key={`c${i}`} className="route-line" pathLength={1} d={l.d} fill="none" stroke="#fff" strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" style={{ "--i": i } as CSSProperties} />
            ))}
            {pv.legs.map((l, i) =>
              l.mode === "walk" ? (
                <path key={`r${i}`} d={l.d} fill="none" stroke="#e2452f" strokeWidth={8} strokeLinecap="round" strokeDasharray="0.1 16" className="route-fade" style={{ "--i": i } as CSSProperties} />
              ) : (
                <path key={`r${i}`} className="route-line" pathLength={1} d={l.d} fill="none" stroke="#e2452f" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" style={{ "--i": i } as CSSProperties} />
              ),
            )}
          </svg>
          {pv.pins.map((p) => (
            <div key={p.n} className="route-pin absolute" style={{ left: `${p.x}%`, top: `${p.y}%`, "--i": p.n - 1 } as CSSProperties}>
              <span className="absolute grid size-[22px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-white bg-red-deep text-xs font-bold text-white tabular shadow-[0_3px_6px_-2px_rgb(0_0_0/0.5)]">
                {p.n}
              </span>
              {p.label && (
                <span
                  className={`absolute flex flex-col items-center rounded-full bg-white/95 px-2.5 pt-0.5 pb-1 leading-none whitespace-nowrap shadow-[0_4px_10px_-4px_rgb(0_0_0/0.45)] ${
                    {
                      right: "left-[15px] -translate-y-1/2",
                      left: "right-[15px] -translate-y-1/2",
                      above: "bottom-[15px] -translate-x-1/2",
                      below: "top-[15px] -translate-x-1/2",
                    }[p.label]
                  }`}
                >
                  <Ml className="text-[13px] leading-[1.45] font-bold">{p.nameMl}</Ml>
                  <span className="text-[9px] font-bold tracking-wider text-ink-soft uppercase">{p.name}</span>
                </span>
              )}
            </div>
          ))}
          {pv.offMap.map((o) => (
            <div
              key={o.name}
              className={`route-pin absolute flex items-center gap-1.5 rounded-full bg-ink py-1 pr-3 pl-1 text-paper shadow-[0_4px_10px_-4px_rgb(0_0_0/0.5)] ${
                { left: "left-2 -translate-y-1/2", right: "right-2 -translate-y-1/2 flex-row-reverse pr-1 pl-3", top: "top-2 -translate-x-1/2", bottom: "bottom-2 -translate-x-1/2" }[o.edge]
              }`}
              style={{ top: o.edge === "left" || o.edge === "right" ? `${o.y}%` : undefined, left: o.edge === "top" || o.edge === "bottom" ? `${o.x}%` : undefined, "--i": 0 } as CSSProperties}
            >
              <span className="grid size-[22px] place-items-center rounded-full bg-red-deep text-xs font-bold text-white tabular">{o.n}</span>
              <Icon name={o.edge === "right" ? "arrow" : "back"} size={14} className={o.edge === "top" ? "rotate-90" : o.edge === "bottom" ? "-rotate-90" : ""} />
              <span className="leading-none">
                <Ml className="block text-[12px] leading-[1.4] font-bold">{o.nameMl}</Ml>
                <span className="block text-[9px] font-bold tracking-wider text-sun uppercase">from {o.name}</span>
              </span>
            </div>
          ))}
        </Reveal>
      </RouteMapLive>

      <ol className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2 xs:grid-cols-2" aria-label="Stops in order">
        {trip.route.stops.map((s, i) => (
          <li key={s.name} className="flex items-center gap-2.5">
            <span className="grid size-6 shrink-0 place-items-center rounded-full bg-red-deep text-xs font-bold text-white tabular" aria-hidden="true">
              {i + 1}
            </span>
            <span className="leading-tight">
              <Ml className="font-bold">{s.nameMl}</Ml> <span className="text-sm font-semibold text-ink-soft">· {s.name}</span>
            </span>
          </li>
        ))}
      </ol>
      <p className="mt-4 text-sm text-ink-soft">
        {hasApprox && (
          <>
            <strong className="text-ink">Approx. route.</strong> Jeep tracks and small hill roads are drawn by hand between the real stops.{" "}
          </>
        )}
        Boundaries: DataMeet (CC BY 2.5 IN).
      </p>
    </section>
  );
}
