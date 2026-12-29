import type { CSSProperties } from "react";
import { CoffeeBranch, HillJeep, SunriseWatchers } from "../Coorg";
import { coorgShapes } from "../shapes/coorg";
import { teaRows } from "../shapes";
import { Layer, Sun } from "./Layer";

/** Jeep headlights climbing the track to the viewpoint, one behind another. */
function TrackLights({ d }: { d: string }) {
  const gap = 150;
  const line = { d, fill: "none", strokeLinecap: "round", strokeDasharray: `0.1 ${gap}`, className: "headlamps", style: { "--gap": gap + 0.1 } as CSSProperties } as const;
  return (
    <>
      <path {...line} stroke="#ffe27a" strokeWidth="18" opacity="0.35" />
      <path {...line} stroke="#fff6d6" strokeWidth="8" />
    </>
  );
}

/**
 * Coorg: sunrise at Mandalpatti. Clouds fill the valleys, jeep lights climb the track to the viewpoint, a jeep
 * full of friends drives by in front and ripe coffee grows beside the road.
 */
export default function CoorgScene() {
  const k = coorgShapes();
  return (
    <>
      <div className="coorg-sun absolute inset-0">
        <Sun cx={600} cy={290} r={58} core="#fff3b0" halo="#ffe27a" />
      </div>
      <Layer depth={0.15} d={0} className="overflow-visible">
        <g className="coorg-lift coorg-far">
          <path d={k.far} fill="#b9614c" />
          <g className="drift drift-slow" fill="#ffdcb8"><path d={k.cloudsFar} /></g>
          <path d={k.sea(408)} fill="#ffdcb8" />
        </g>
      </Layer>
      <Layer depth={0.3} d={1} className="overflow-visible">
        <g className="coorg-lift coorg-far">
          <path d={k.mid} fill="#8d4a45" />
          <g className="drift" fill="#ffead2"><path d={k.cloudsMid} /></g>
          <path d={k.sea(468)} fill="#ffead2" />
        </g>
      </Layer>
      <Layer depth={0.5} d={2} className="overflow-visible">
        <g className="coorg-lift">
          <g className="coorg-aside">
            <path d={k.hill} fill="#6f8f3f" />
            <path d={k.hillShade} fill="#4d7a3e" />
            <path d={k.track} fill="none" stroke="#a8683f" strokeWidth="8" strokeLinecap="round" />
            <TrackLights d={k.track} />
            <SunriseWatchers transform="translate(700 283) scale(1.15)" />
          </g>
          <g className="coorg-near"><g className="drift drift-slow" fill="#fff6e8"><path d={k.cloudsNear} /></g></g>
          <path d={k.sea(546)} fill="#fff6e8" />
        </g>
      </Layer>
      <Layer depth={0.85} d={4} className="overflow-visible">
        <g className="coorg-lift">
          <path d={k.verge} fill="#2f6b45" />
          <path d={k.road} fill="#a8683f" />
          <path d={k.ruts} stroke="#8a5030" strokeWidth="4" fill="none" />
          <g className="taxi-run"><HillJeep transform="translate(640 596)" /></g>
          {teaRows({ y: 628, rows: 8, seed: 27, gap: 34, x0: -160, x1: 1360 }).map((r, i) => <path key={i} d={r.d} fill={r.dark ? "#143d2b" : "#1a4c34"} />)}
          {Array.from({ length: 12 }, (_, i) => (
            <CoffeeBranch key={i} seed={i + 1} joints={i % 3 === 1 ? 2 : 3} transform={`translate(${-60 + i * 122} ${736 + (i % 2) * 26}) rotate(${(i % 5) * 5 - 10})`} />
          ))}
        </g>
      </Layer>
    </>
  );
}
