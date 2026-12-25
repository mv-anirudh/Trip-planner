import type { CSSProperties } from "react";
import { sunBands } from "./shapes/andaman";

/** The setting sun, with the flat bands across its lower half. With motion allowed it sinks into place on load. */
export function SunsetSun({ cx, cy, r, animate = true }: { cx: number; cy: number; r: number; animate?: boolean }) {
  return (
    <g className={animate ? "sunset" : undefined}>
      <circle className={animate ? "halo" : undefined} cx={cx} cy={cy} r={r * 1.45} fill="#ffb46b" opacity="0.22" />
      <circle cx={cx} cy={cy} r={r} fill="#ffdc85" />
      <circle cx={cx} cy={cy - r * 0.22} r={r * 0.7} fill="#ffeaa6" />
      {sunBands(cx, cy, r).map((d, i) => (
        <path key={i} d={d} fill="#f08a52" opacity="0.75" />
      ))}
    </g>
  );
}

/**
 * Wat Arun from across the river: the tall central prang, its four smaller ones and the terrace.
 * Base centre at (0, 0). The gold lamps come on one tier at a time, from the ground up.
 */
export function WatArun({ transform, animate = true }: { transform: string; animate?: boolean }) {
  const lamp = (i: number, d: string) => (
    <path
      key={i}
      className={animate ? "lamp" : undefined}
      style={{ "--i": i } as CSSProperties}
      d={d}
      stroke="#ffd43b"
      strokeWidth="4.5"
      strokeLinecap="round"
      strokeDasharray="0.1 13"
      fill="none"
    />
  );
  const small = (x: number) => (
    <g key={x} transform={`translate(${x} 0)`}>
      <path d="M-30,0 L-26,-42 H-16 L-11,-66 L-6,-70 L-2,-112 H2 L6,-70 L11,-66 L16,-42 H26 L30,0Z" />
    </g>
  );
  return (
    <g transform={transform}>
      <g fill="#35164a">
        <path d="M-150,0 V-22 H150 V0Z" />
        {[-112, 112].map(small)}
        <path d="M-82,-22 L-64,-52 H-52 L-40,-94 H-33 L-24,-142 H-19 L-12,-196 H-7 L-3,-248 H-1 V-272 H1 V-248 H3 L7,-196 H12 L19,-142 H24 L33,-94 H40 L52,-52 H64 L82,-22Z" />
        {[-68, 68].map(small)}
      </g>
      {lamp(0, "M-140,-12 H140")}
      {lamp(1, "M-56,-44 H56")}
      {lamp(2, "M-34,-88 H34")}
      {lamp(3, "M-18,-136 H18")}
      {lamp(4, "M-7,-190 H7")}
      <circle className={animate ? "lamp" : undefined} style={{ "--i": 5 } as CSSProperties} cy="-274" r="4" fill="#fff3b0" />
    </g>
  );
}

/**
 * A Thai longtail boat, facing right, waterline centre at (0, 0): the high prow tied with ribbons,
 * an awning, the boatman at the stern and the engine's long propeller shaft kicking up spray.
 */
export function Longtail({ transform, still = false }: { transform: string; still?: boolean }) {
  const move = (name: string) => (still ? undefined : name);
  return (
    <g transform={transform}>
      <g className={move("bob")}>
        {/* wake and spray behind the propeller */}
        <g className={move("glint")} stroke="#d9f4ef" strokeWidth="3.5" strokeLinecap="round" fill="none">
          <path d="M-190 14 h34 M-166 22 h52 M-130 8 h18 M-60 18 h70 M60 14 h40" />
          <path d="M-158 8 q-8 -12 -18 -10 M-150 6 q-2 -14 -12 -18" />
        </g>
        {/* shaft and engine */}
        <path d="M-84,-20 L-152,10" stroke="#1d1b18" strokeWidth="4" strokeLinecap="round" />
        <rect x="-92" y="-28" width="18" height="12" rx="3" fill="#46525c" />
        {/* the boatman */}
        <path d="M-70,-12 L-67,-34 H-57 L-54,-12Z" fill="#f2a33a" />
        <circle cx="-62" cy="-40" r="6" fill="#c98b62" />
        <path d="M-70,-42 Q-62,-52 -54,-42Z" fill="#1d1b18" />
        {/* awning */}
        <path d="M-30,-10 V-40 M36,-10 V-40" stroke="#1d1b18" strokeWidth="3.5" />
        <path d="M-42,-38 Q3,-52 48,-38 V-32 Q3,-44 -42,-32Z" fill="#f2a33a" />
        {/* two passengers */}
        <circle cx="-8" cy="-22" r="6" fill="#c98b62" />
        <path d="M-17,-8 q9 -18 18 0Z" fill="#fffaee" />
        <circle cx="18" cy="-22" r="6" fill="#a8694a" />
        <path d="M9,-8 q9 -18 18 0Z" fill="#ffd43b" />
        {/* hull, rising to the long prow */}
        <path d="M-100,-12 H62 Q92,-14 110,-34 L132,-62 L140,-58 L116,-16 Q100,6 62,8 H-62 Q-92,6 -100,-12Z" fill="#241510" />
        <path d="M-90,-8 H60 Q82,-9 96,-18" stroke="#e2452f" strokeWidth="6" strokeLinecap="round" fill="none" />
        <path d="M-80,0 H56" stroke="#3f9972" strokeWidth="3" strokeLinecap="round" />
        {/* ribbons tied round the prow, fluttering back in the wind */}
        {[
          { y: -56, fill: "#ff5d8f", delay: 0 },
          { y: -50, fill: "#ffd43b", delay: -0.35 },
          { y: -44, fill: "#5fd0c5", delay: -0.7 },
        ].map((r) => (
          <g key={r.fill} transform={`translate(${r.y < -50 ? 130 : 126} ${r.y})`}>
            <path className={move("ribbon")} style={{ animationDelay: `${r.delay}s` }} d="M0,0 Q-14,-6 -34,4 L-32,10 Q-14,2 0,6Z" fill={r.fill} />
          </g>
        ))}
      </g>
    </g>
  );
}

/** The flight in from Kochi, trailing its dotted route. Nose at (0, 0), facing right. */
export function Plane({ animate = true }: { animate?: boolean }) {
  return (
    <g className={animate ? "flight" : "flight-still"}>
      <path d="M-34,2 H-190" stroke="#fffaee" strokeWidth="3" strokeLinecap="round" strokeDasharray="0.1 12" opacity="0.75" />
      <path d="M2,0 Q0,-5 -10,-5 H-16 L-30,-22 H-36 L-29,-5 H-44 L-50,-13 H-54 L-51,0 L-54,6 H-49 L-43,3 H-28 L-36,17 H-30 L-15,3 H-8 Q0,3 2,0Z" fill="#fffaee" />
    </g>
  );
}
