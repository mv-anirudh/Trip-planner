import type { CSSProperties } from "react";
import { ghatAt } from "./shapes/nilgiri";

/**
 * A car on the Coonoor ghat, side view, facing right, wheels on (0, 0). With motion allowed it climbs the road
 * (`--f` is its place in the loop); otherwise it rests at that spot, facing the way the road runs there.
 */
export function GhatCar({ f, body, animate = true }: { f: number; body: string; animate?: boolean }) {
  const { x, y, dir } = ghatAt(f);
  const style = { "--f": f, "--rx": `${x.toFixed(1)}px`, "--ry": `${y.toFixed(1)}px`, "--rs": dir } as CSSProperties;
  return (
    <g className={animate ? "ghat-car" : "ghat-car-still"} style={style}>
      <ellipse cx="0" cy="1" rx="17" ry="2.5" fill="#0b2b22" opacity="0.28" />
      <path d="M-16,-3 V-9 Q-16,-12 -12,-12.5 L-8,-13 L-4,-19 Q-3,-20.5 0,-20.5 H8 Q10,-20.5 11,-19 L14,-13 Q16.5,-12.5 16.5,-9 V-3Z" fill={body} />
      <path d="M-5,-13 L-2.5,-18 H1 V-13Z M3.5,-13 V-18 H8.5 L11.5,-13Z" fill="#dff1f2" />
      <rect x="13.5" y="-10" width="3" height="2.6" rx="1" fill="#ffd43b" />
      <circle cx="-9" cy="-3" r="3.6" fill="#1d1b18" />
      <circle cx="9" cy="-3" r="3.6" fill="#1d1b18" />
      <circle cx="-9" cy="-3" r="1.3" fill="#c9d3d1" />
      <circle cx="9" cy="-3" r="1.3" fill="#c9d3d1" />
    </g>
  );
}

/** A swan pedal boat on Emerald Lake, waterline centre at (0, 0). */
export function PedalSwan({ transform, body = "#ffffff", still = false }: { transform: string; body?: string; still?: boolean }) {
  return (
    <g transform={transform}>
      <g className={still ? undefined : "bob"}>
        <g className={still ? undefined : "glint"} stroke="#d6f0e8" strokeWidth="2.5" strokeLinecap="round" opacity="0.7">
          <path d="M-34 6 h18 M16 8 h24" />
        </g>
        <path d="M-24,-4 Q-26,-18 -8,-18 H18 Q30,-18 28,-4 Q0,2 -24,-4Z" fill={body} />
        <path d="M18,-17 Q30,-18 26,-32 Q24,-38 28,-40" stroke={body} strokeWidth="6" strokeLinecap="round" fill="none" />
        <circle cx="29" cy="-42" r="5" fill={body} />
        <path d="M33,-43 l8,2 l-8,3Z" fill="#f2a33a" />
        <rect x="-12" y="-26" width="16" height="9" rx="3" fill="#ef6a4a" />
        <path d="M-24,-4 Q0,2 28,-4" stroke="#bfd9d2" strokeWidth="2" fill="none" />
      </g>
    </g>
  );
}
