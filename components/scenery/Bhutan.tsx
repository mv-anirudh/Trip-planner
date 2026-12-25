import type { CSSProperties } from "react";
import { nestShapes } from "./shapes/bhutan";

const WALL = "#f6eadb";
const BAND = "#9c2f2a";
const GOLD = "#f0b93a";
const GOLD_SHADE = "#c98a1c";
const FLAGS = ["#2f6fd0", "#fffaee", "#e2452f", "#2f9e63", "#ffd43b"];

/**
 * Tiger's Nest, the right end of its ledge at (0, 0). The windows glow and the finials catch the first light;
 * the cliff itself is drawn by the scene.
 */
export function TigersNest({ transform, still = false }: { transform: string; still?: boolean }) {
  const n = nestShapes();
  return (
    <g transform={transform}>
      <path d={n.ledge} fill="#5c4a66" />
      <path d={n.walls} fill={WALL} />
      <path d={n.bands} fill={BAND} />
      <path d={n.roofs} fill={GOLD} />
      <path d={n.roofShade} fill={GOLD_SHADE} />
      <path d={n.finials} stroke={GOLD} strokeWidth="3" strokeLinecap="round" fill="none" />
      <path className={still ? undefined : "glint"} d={n.windows} fill="#ffd43b" />
    </g>
  );
}

/**
 * A string of prayer flags between two poles' tops, sagging in the middle. Each flag flutters on its own beat;
 * `still` keeps them hanging. Flags are blue, white, red, green and yellow, in that order.
 */
export function FlagLine({ from, to, sag = 26, n = 12, still = false }: { from: [number, number]; to: [number, number]; sag?: number; n?: number; still?: boolean }) {
  const at = (t: number): [number, number] => [from[0] + (to[0] - from[0]) * t, from[1] + (to[1] - from[1]) * t + Math.sin(t * Math.PI) * sag];
  const mid = at(0.5);
  return (
    <g>
      <path d={`M${from[0]},${from[1]} Q${mid[0]},${mid[1] + sag * 0.5} ${to[0]},${to[1]}`} stroke="#2a1d2e" strokeWidth="2" fill="none" />
      {Array.from({ length: n }, (_, i) => {
        const [x, y] = at((i + 0.7) / (n + 0.4));
        return (
          <path
            key={i}
            className={still ? undefined : "ribbon"}
            style={{ transformOrigin: `${x.toFixed(1)}px ${y.toFixed(1)}px`, animationDelay: `${(i % 5) * -0.14}s` } as CSSProperties}
            d={`M${(x - 7).toFixed(1)},${y.toFixed(1)} h14 v15 h-14Z`}
            fill={FLAGS[i % 5]}
          />
        );
      })}
    </g>
  );
}

/** A pole with a long white streamer, foot at (0, 0). */
export function FlagPole({ transform, h = 90 }: { transform: string; h?: number }) {
  return (
    <g transform={transform}>
      <path d={`M0,0 V${-h}`} stroke="#2a1d2e" strokeWidth="4" strokeLinecap="round" />
      <path d={`M2,${-h} h26 l-8,${h * 0.5} h-18Z`} fill="#fffaee" opacity="0.92" />
    </g>
  );
}

/**
 * Pilgrims on the trail up to the monastery. Like the Kedarkantha headlamps, they are the round caps of a
 * dashed stroke, so moving the dash offset walks them all uphill; without motion they rest on the trail.
 */
export function Pilgrims({ d, gap = 40, size = 7, animate = true }: { d: string; gap?: number; size?: number; animate?: boolean }) {
  const dots = { d, fill: "none", strokeLinecap: "round", strokeLinejoin: "round", strokeDasharray: `0.1 ${gap}`, style: { "--gap": gap + 0.1 } as CSSProperties } as const;
  const cls = animate ? "headlamps" : undefined;
  return (
    <g>
      <path d={d} fill="none" stroke="#e9d3b0" strokeWidth={size * 0.4} strokeLinejoin="round" strokeLinecap="round" opacity="0.8" />
      <path {...dots} className={cls} stroke="#e2452f" strokeWidth={size} />
    </g>
  );
}
