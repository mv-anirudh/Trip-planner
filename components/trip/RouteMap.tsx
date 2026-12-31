import type { CSSProperties } from "react";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Ml } from "@/components/ui/Ml";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { routePreview } from "@/lib/geo";
import type { Trip } from "@/lib/schema";
import { RouteCloseUp } from "./RouteCloseUp";
import { RouteMapLive } from "./RouteMapLive";
import { RoutePlayer } from "./RoutePlayer";

export const STATE_FILL: Record<string, string> = { Kerala: "#e7f0d2", Karnataka: "#e3e8c4", "Tamil Nadu": "#f6e3c0", "Himachal Pradesh": "#eef1e4", "Arunanchal Pradesh": "#cfe3ae", Thailand: "#e7f0d2", "Andaman & Nicobar Island": "#cfe3ae" };
/** Outlines from data/countries.geojson; everything else is an Indian state. */
const COUNTRIES = new Set(["Malaysia", "Bhutan", "Vietnam", "Cambodia", "Laos", "Thailand", "Myanmar"]);
/** Where a pin's name sits around it. */
export const PIN_LABEL = {
  right: "left-[16px] -translate-y-1/2",
  left: "right-[16px] -translate-y-1/2",
  above: "bottom-[16px] -translate-x-1/2",
  below: "top-[16px] -translate-x-1/2",
  ne: "bottom-[15px] left-[6px]",
  nw: "bottom-[15px] right-[6px]",
  sw: "top-[15px] right-[6px]",
};
const VEHICLE: Record<string, IconName> = { car: "car", jeep: "transport", walk: "walk", train: "train", toytrain: "train", bus: "bus", boat: "boat", flight: "flight" };
/** Legs that aren't on a road are dashed: footsteps and boat wakes dotted, flights in long dashes. */
export const DASH: Record<string, string> = { walk: "0.1 16", boat: "0.1 16", flight: "20 18" };

const ms = (v: number) => `${v}ms`;

/**
 * Route map drawn at build time. On screen it plays like the reels: the line draws
 * itself, a vehicle rides the head of it, and pins pop as it reaches them.
 * The live MapLibre map loads only when tapped.
 */
export function RouteMap({ trip }: { trip: Trip }) {
  const pv = routePreview(trip);
  const hasApprox = trip.route.approx || trip.route.lineGeoJSON.features.some((f) => f.properties.approx);
  const last = pv.legs.length - 1;
  const abroad = pv.states.filter((s) => COUNTRIES.has(s.name)).length;
  const credits = [abroad < pv.states.length && "DataMeet (CC BY 2.5 IN)", abroad > 0 && "Natural Earth"].filter(Boolean).join(", ");
  return (
    <section aria-labelledby="route">
      <SectionHeading id="route" en="Route map" ml="റൂട്ട്" />
      <RouteMapLive stops={trip.route.stops} lines={trip.route.lineGeoJSON} fit={pv.focusBounds} aspect={`${pv.width} / ${pv.height}`}>
        <RoutePlayer>
          <svg viewBox={`0 0 ${pv.width} ${pv.height}`} className="absolute inset-0 h-full w-full" role="img" aria-label={`Map of the route: ${trip.route.stops.map((s) => s.name).join(", ")}`}>
            <rect width={pv.width} height={pv.height} fill={pv.coastal ? "#9fd3ea" : "#e4dcc6"} />
            {pv.states.map((s) => (
              <path key={s.name} d={s.d} fill={STATE_FILL[s.name] ?? "#efe7d4"} stroke="#c9b98f" strokeWidth={2} strokeLinejoin="round" />
            ))}

            {/* roads that are shut: grey dashes, shown once the trip has played */}
            {pv.closed.map((c, i) => (
              <path key={`x${i}`} className="route-late" d={c.d} fill="none" stroke="#8c8577" strokeWidth={6} strokeDasharray="14 12" strokeLinecap="round" style={{ "--at": ms(pv.total) } as CSSProperties} />
            ))}

            {/* white casing, then the red line, each leg drawn in turn */}
            {pv.legs.map((l, i) => (
              <path key={`c${i}`} className="route-line" pathLength={1} d={l.d} fill="none" stroke="#fff" strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" style={{ "--t0": ms(l.t0), "--dur": ms(l.dur) } as CSSProperties} />
            ))}
            {pv.legs.map((l, i) =>
              DASH[l.mode] ? (
                <path key={`r${i}`} className="route-late" d={l.d} fill="none" stroke="#e2452f" strokeWidth={8} strokeLinecap="round" strokeDasharray={DASH[l.mode]} style={{ "--at": ms(l.t0) } as CSSProperties} />
              ) : (
                <path key={`r${i}`} className="route-line" pathLength={1} d={l.d} fill="none" stroke="#e2452f" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" style={{ "--t0": ms(l.t0), "--dur": ms(l.dur) } as CSSProperties} />
              ),
            )}

            {/* the vehicle riding the head of the line; hidden unless the animation runs */}
            {pv.legs.map((l, i) => (
              <g key={`v${i}`} opacity={0} className="no-print">
                <circle r={27} fill="#fff" stroke="#b3311d" strokeWidth={5} />
                <Icon name={VEHICLE[l.mode] ?? "car"} x={-17} y={-17} width={34} height={34} size={34} color="#1d1b18" strokeWidth={2.2} />
                <animateMotion
                  id={`kkv${i}`}
                  data-first={i === 0 ? "" : undefined}
                  path={l.d}
                  dur={ms(l.dur)}
                  begin={i === 0 ? "indefinite" : `kkv${i - 1}.end`}
                  calcMode="paced"
                  fill="freeze"
                />
                <set attributeName="opacity" to="1" begin={`kkv${i}.begin`} />
                {i !== last && <set attributeName="opacity" to="0" begin={`kkv${i}.end`} />}
              </g>
            ))}
          </svg>

          {pv.pins.map((p) => (
            <div key={p.nums.join()} className="route-pin absolute" style={{ left: `${p.x}%`, top: `${p.y}%`, "--at": ms(p.t) } as CSSProperties}>
              <span className="absolute flex h-[24px] min-w-[24px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-red-deep px-1 text-xs font-bold whitespace-nowrap text-white tabular shadow-[0_3px_6px_-2px_rgb(0_0_0/0.5)]">
                {p.nums.length > 1 ? `${p.nums[0]}–${p.nums[p.nums.length - 1]}` : p.nums[0]}
              </span>
              {p.label && (
                <span
                  className={`absolute flex flex-col items-center rounded-full bg-white/95 px-2.5 pt-0.5 pb-1 leading-none whitespace-nowrap shadow-[0_4px_10px_-4px_rgb(0_0_0/0.45)] ${
                    PIN_LABEL[p.label]
                  }`}
                >
                  <Ml className="text-[13px] leading-[1.45] font-bold">{p.nameMl}</Ml>
                  <span className="text-[11px] font-bold tracking-wide text-ink-soft uppercase">{p.name}</span>
                </span>
              )}
            </div>
          ))}

          {pv.closed.map((c) => (
            <div key={c.note} className="route-pin absolute" style={{ left: `${c.x}%`, top: `${c.y}%`, "--at": ms(pv.total) } as CSSProperties}>
              <span className="absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-1 rounded-full bg-white/95 py-0.5 pr-2 pl-0.5 text-[10px] font-bold whitespace-nowrap text-red-deep shadow-[0_4px_10px_-4px_rgb(0_0_0/0.45)]">
                <span className="grid size-[18px] place-items-center rounded-full bg-red-deep text-white">
                  <Icon name="close" size={12} strokeWidth={3} />
                </span>
                {c.note}
              </span>
            </div>
          ))}

          {pv.locator && (
            <svg viewBox="0 0 100 100" className={`absolute top-2 ${pv.locator.left ? "left-2" : "right-2"} size-[84px] overflow-hidden rounded-2xl border-2 border-white bg-[#e4dcc6] shadow-[0_4px_10px_-4px_rgb(0_0_0/0.45)]`} aria-hidden="true">
              {pv.locator.states.map((s) => (
                <path key={s.name} d={s.d} fill={s.name === pv.locator!.home ? "#eef1e4" : "#d9cfb3"} stroke="#b8a77a" strokeWidth={0.8} strokeLinejoin="round" />
              ))}
              <rect x={pv.locator.frame[0]} y={pv.locator.frame[1]} width={pv.locator.frame[2]} height={pv.locator.frame[3]} fill="#e2452f" fillOpacity={0.25} stroke="#b3311d" strokeWidth={2.2} />
            </svg>
          )}

          {pv.offMap.map((o) => (
            <div
              key={o.name}
              className={`route-pin absolute flex items-center gap-1.5 rounded-full bg-ink py-1 pr-3 pl-1 text-paper shadow-[0_4px_10px_-4px_rgb(0_0_0/0.5)] ${
                { left: "left-2 -translate-y-1/2", right: "right-2 -translate-y-1/2 flex-row-reverse pr-1 pl-3", top: "top-2 -translate-x-1/2", bottom: "bottom-[4.25rem] -translate-x-1/2" }[o.edge]
              }`}
              style={{ top: o.edge === "left" || o.edge === "right" ? `${o.y}%` : undefined, left: o.edge === "top" || o.edge === "bottom" ? `${o.x}%` : undefined, "--at": "0ms" } as CSSProperties}
            >
              <span className="grid size-[22px] place-items-center rounded-full bg-red-deep text-xs font-bold text-white tabular">{o.n}</span>
              <Icon name={o.edge === "right" ? "arrow" : "back"} size={14} className={o.edge === "top" ? "rotate-90" : o.edge === "bottom" ? "-rotate-90" : ""} />
              <span className="leading-none">
                <Ml className="block text-[12px] leading-[1.4] font-bold">{o.nameMl}</Ml>
                <span className="block text-[11px] font-bold tracking-wide text-sun uppercase">from {o.name}</span>
              </span>
            </div>
          ))}
        </RoutePlayer>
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
      <RouteCloseUp trip={trip} />
      <p className="mt-4 text-sm text-ink-soft">
        {hasApprox && (
          <>
            <strong className="text-ink">Approx. route.</strong> Lines are drawn between the real stops, not turn by turn.{" "}
          </>
        )}
        Boundaries: {credits}.
      </p>
    </section>
  );
}
