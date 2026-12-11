import type { CSSProperties } from "react";

/**
 * The summit trail with a line of trekkers' headlamps on it. The lamps are the round caps of a dashed stroke,
 * so moving the dash offset walks them all uphill; without motion they rest on the trail.
 */
export function Headlamps({ d, gap = 44, size = 7, animate = true }: { d: string; gap?: number; size?: number; animate?: boolean }) {
  const lamps = { d, fill: "none", strokeLinecap: "round", strokeLinejoin: "round", strokeDasharray: `0.1 ${gap}`, style: { "--gap": gap + 0.1 } as CSSProperties } as const;
  const cls = animate ? "headlamps" : undefined;
  return (
    <g>
      <path d={d} fill="none" stroke="#8fa3cf" strokeWidth={size * 0.35} strokeLinejoin="round" strokeLinecap="round" />
      <path {...lamps} className={cls} stroke="#ffd43b" strokeWidth={size * 2.6} opacity="0.3" />
      <path {...lamps} className={cls} stroke="#f2a33a" strokeWidth={size} />
    </g>
  );
}

/** The red flag on the summit, foot of its pole at (0, 0). */
export function SummitFlag({ transform, still = false }: { transform: string; still?: boolean }) {
  return (
    <g transform={transform}>
      <path d="M0,4 V-40" stroke="#3b2216" strokeWidth="3.5" strokeLinecap="round" />
      <path className={still ? undefined : "ribbon"} style={{ transformOrigin: "0px -31px" }} d="M1,-40 L34,-31 L1,-22Z" fill="#e2452f" />
    </g>
  );
}

/** A dome tent lit from inside, centre of its floor at (0, 0). */
export function Tent({ transform, body = "#f2a33a", shade = "#a85a12", still = false }: { transform: string; body?: string; shade?: string; still?: boolean }) {
  return (
    <g transform={transform}>
      <g className={still ? undefined : "glint"} fill="#ffd43b" opacity="0.45">
        <ellipse cy="-14" rx="66" ry="38" opacity="0.45" />
        <ellipse cy="-6" rx="52" ry="16" />
      </g>
      <path d="M-42,0 L0,-52 L42,0Z" fill={body} />
      <path d="M-13,0 L0,-52 L13,0Z" fill={shade} />
      <path d="M-48,1 H48" stroke="#c9d6f0" strokeWidth="4" strokeLinecap="round" />
    </g>
  );
}
