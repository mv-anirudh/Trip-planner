import type { CSSProperties } from "react";
import { Reveal } from "@/components/ui/Reveal";

type Day = { day: number; title: string; climb: number };

/**
 * The whole trek as one up-and-down line, day by day: a sketch of where you sleep high and low, not an
 * elevation profile. Each day ends at its `climb` height; a day that tops out and comes back (summit day)
 * peaks at 1 in the middle; if it is the last day, it goes all the way down. The line draws itself when it scrolls into view.
 */
export function ClimbSketch({ days, summit }: { days: Day[]; summit: string }) {
  const W = 600;
  const H = 190;
  const top = 34;
  const ground = H - 34;
  const y = (c: number) => ground - c * (ground - top);
  const pad = 14;
  const seg = (W - pad * 2) / days.length;

  const pts: [number, number][] = [[pad, y(0)]];
  let prev = 0;
  days.forEach((d, i) => {
    const x0 = pad + i * seg;
    if (d.climb === 1) {
      // up to the top and back down to where the day started, or home on the last day
      pts.push([x0 + seg * 0.5, y(1)], [x0 + seg, y(i === days.length - 1 ? 0 : prev)]);
    } else {
      pts.push([x0 + seg, y(d.climb)]);
      prev = d.climb;
    }
  });
  const line = pts.map(([x, py], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${py.toFixed(1)}`).join(" ");
  const fill = `${line} L${W - pad} ${H} L${pad} ${H}Z`;
  const peak = pts.find(([, py]) => py === y(1));

  return (
    <Reveal kind="route" threshold={0.35} className="rounded-[28px] bg-[#dcebe6] p-4 pb-2">
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label={`Sketch of the climb: ${days.map((d) => `day ${d.day}, ${d.title}`).join("; ")}`}>
        <path d={fill} fill="#2f5e4c" opacity="0.18" />
        {days.slice(1).map((d, i) => (
          <line key={d.day} x1={pad + (i + 1) * seg} x2={pad + (i + 1) * seg} y1={top - 10} y2={H} stroke="#2f5e4c" strokeOpacity="0.25" strokeDasharray="4 5" />
        ))}
        <path className="route-line" d={line} pathLength={1} fill="none" stroke="#e2452f" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" style={{ "--dur": "1.8s" } as CSSProperties} />
        {pts.map(([x, py], i) => (
          <circle key={i} className="route-pin" cx={x} cy={py} r={i === 0 || i === pts.length - 1 ? 6 : 5} fill="#fffaee" stroke="#1d1b18" strokeWidth="2.5" style={{ "--at": `${200 + (i / (pts.length - 1)) * 1700}ms`, transformBox: "fill-box", transformOrigin: "center" } as CSSProperties} />
        ))}
        {peak && (
          <text className="route-late fill-ink text-[15px] font-extrabold" x={peak[0]} y={peak[1] - 14} textAnchor="middle" style={{ "--at": "1300ms" } as CSSProperties}>
            {summit}
          </text>
        )}
        {days.map((d, i) => (
          <text key={d.day} x={pad + i * seg + seg / 2} y={H - 8} textAnchor="middle" className="fill-ink text-[14px] font-extrabold">
            Day {d.day}
          </text>
        ))}
      </svg>
      <p className="mt-1 text-center text-xs font-semibold text-ink-soft">A sketch of the ups and downs, not to scale</p>
    </Reveal>
  );
}
