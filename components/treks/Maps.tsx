import Link from "next/link";
import type { CSSProperties } from "react";
import { Reveal } from "@/components/ui/Reveal";
import type { EventMap } from "@/lib/geo";

/** Kerala drawn flat, its neighbours dimmer, with a pin and a label per trek. Pins pop in north to south. */
export function KeralaTrekMap({ map, pins }: { map: EventMap; pins: { href: string; label: string; heightM: number; side: "right" | "left" }[] }) {
  const order = map.pins.map((p, i) => ({ ...p, i })).sort((a, b) => a.y - b.y);
  return (
    <Reveal kind="route" threshold={0.25}>
      <svg viewBox={`-10 -10 ${map.width + 70} ${map.height + 20}`} className="h-auto w-full" role="img" aria-label="Map of Kerala with the treks marked">
        {map.land.map((st) => (
          <path key={st.name} d={st.d} fill={st.home ? "#1e7a52" : "#cfdcc7"} fillOpacity={st.home ? 0.9 : 0.8} stroke="#fffaee" strokeWidth={1.4} strokeLinejoin="round" />
        ))}
        {order.map(({ x, y, i }, n) => {
          const p = pins[i];
          const right = p.side === "right";
          return (
            <Link key={p.href} href={p.href} className="route-pin group" style={{ "--at": `${200 + n * 140}ms`, transformBox: "fill-box", transformOrigin: "50% 100%" } as CSSProperties}>
              <circle cx={x} cy={y} r={14} fill="transparent" />
              <path d={`M${x} ${y} l-6 -11 a7 7 0 1 1 12 0z`} fill="#e2452f" stroke="#fffaee" strokeWidth={1.6} />
              <circle cx={x} cy={y - 14} r={2.6} fill="#fffaee" />
              <text x={right ? x + 10 : x - 10} y={y - 9} textAnchor={right ? "start" : "end"} className="fill-ink text-[15px] font-extrabold group-hover:fill-green-deep" paintOrder="stroke" stroke="#fffaee" strokeWidth={4} strokeLinejoin="round">
                {p.label}
              </text>
              <text x={right ? x + 10 : x - 10} y={y + 7} textAnchor={right ? "start" : "end"} className="fill-ink-soft text-[12px] font-bold" paintOrder="stroke" stroke="#fffaee" strokeWidth={4} strokeLinejoin="round">
                {p.heightM.toLocaleString("en-IN")} m
              </text>
            </Link>
          );
        })}
      </svg>
    </Reveal>
  );
}

/**
 * A trek's own route: the lit state and the one across the border, the trail sketched as a curve through
 * the stops. The trail draws itself, then the stops pop in. `marks` are faint state names.
 */
export function TrailMap({
  map,
  stops,
  marks,
}: {
  map: EventMap;
  stops: { name: string; note: string; labelSide: "right" | "left" }[];
  marks: { x: number; y: number; text: string }[];
}) {
  const pts = map.pins;
  // a gentle wiggle between stops so it reads as a trail, not a road
  const d = pts
    .map((p, i) => {
      if (i === 0) return `M${p.x} ${p.y}`;
      const a = pts[i - 1];
      const mx = (a.x + p.x) / 2;
      const my = (a.y + p.y) / 2;
      const nx = -(p.y - a.y) * 0.18;
      const ny = (p.x - a.x) * 0.18;
      return `Q${mx + nx} ${my + ny} ${mx} ${my} T${p.x} ${p.y}`;
    })
    .join(" ");
  return (
    <Reveal kind="route" threshold={0.3}>
      <svg viewBox={`0 0 ${map.width} ${map.height}`} className="h-auto w-full overflow-hidden rounded-[24px]" role="img" aria-label={`Route sketch: ${stops.map((s) => s.name).join(", then ")}`}>
        <rect width={map.width} height={map.height} fill="#f3e3c2" />
        {map.land.map((st) => (
          <path key={st.name} d={st.d} fill={st.home ? "#cfe3bf" : "#f3e3c2"} stroke={st.home ? "none" : "#e2452f"} strokeWidth={st.home ? 0 : 1.4} strokeDasharray={st.home ? undefined : "5 5"} />
        ))}
        {marks.map((m) => (
          <text key={m.text} x={m.x} y={m.y} textAnchor="middle" className="fill-ink-soft/60 text-[11px] font-extrabold tracking-[0.3em]">
            {m.text}
          </text>
        ))}
        <mask id="trail-mask">
          <path className="route-line" d={d} pathLength={1} fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" style={{ "--dur": "1.6s" } as CSSProperties} />
        </mask>
        <path d={d} fill="none" stroke="#165e3f" strokeWidth={3.4} strokeLinecap="round" strokeDasharray="0.1 7" mask="url(#trail-mask)" />
        {pts.map((p, i) => {
          const s = stops[i];
          const right = s.labelSide === "right";
          const last = i === pts.length - 1;
          return (
            <g key={s.name} className="route-pin" style={{ "--at": `${300 + i * 650}ms`, transformBox: "fill-box", transformOrigin: "center" } as CSSProperties}>
              <circle cx={p.x} cy={p.y} r={last ? 7 : 5.5} fill="#e2452f" stroke="#fffaee" strokeWidth={2} />
              <text x={right ? p.x + 11 : p.x - 11} y={p.y - 2} textAnchor={right ? "start" : "end"} className="fill-ink text-[13px] font-extrabold" paintOrder="stroke" stroke="#f3e3c2" strokeWidth={4} strokeLinejoin="round">
                {s.name}
              </text>
              <text x={right ? p.x + 11 : p.x - 11} y={p.y + 12} textAnchor={right ? "start" : "end"} className="fill-ink-soft text-[10.5px] font-bold uppercase" paintOrder="stroke" stroke="#f3e3c2" strokeWidth={4} strokeLinejoin="round">
                {s.note}
              </text>
            </g>
          );
        })}
      </svg>
    </Reveal>
  );
}
