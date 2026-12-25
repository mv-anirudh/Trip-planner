import type { CSSProperties } from "react";
import { rnd } from "./shapes";
import { rootBridgeShapes } from "./shapes/meghalaya";

const ROOT = "#6b4a2f";
const ROOT_LIGHT = "#b48a58";
const ROOT_DARK = "#3f2a1b";

/**
 * Trekkers on a bridge: each is a jacket (a fat round dot) with a head above it. Both are the round caps of a
 * dashed stroke, so moving the dash offset walks them all along the deck; without motion they rest on it.
 */
export function Walkers({ d, gap = 96, colors, animate = true, size = 9 }: { d: string; gap?: number; colors: string[]; animate?: boolean; size?: number }) {
  const cls = animate ? "headlamps" : undefined;
  const dots = (i: number) => ({ d, fill: "none", strokeLinecap: "round", strokeLinejoin: "round", strokeDasharray: `0.1 ${gap}`, strokeDashoffset: -i * 31, className: cls, style: { "--gap": gap + 0.1 } as CSSProperties }) as const;
  return (
    <g>
      {colors.map((c, i) => (
        <g key={i}>
          <path {...dots(i)} stroke={c} strokeWidth={size} />
          <g transform={`translate(0 ${-size * 0.95})`}>
            <path {...dots(i)} stroke="#2a1d2e" strokeWidth={size * 0.55} />
          </g>
        </g>
      ))}
    </g>
  );
}

/**
 * The Nongriat double-decker root bridge, left foot of the lower deck at (0, 0). Roots of a rubber fig, woven
 * across the stream: two decks, ties between them, roots dripping underneath and trekkers crossing both ways.
 */
export function RootBridge({ transform, animate = true }: { transform: string; animate?: boolean }) {
  const b = rootBridgeShapes();
  const rev = (d: string) => {
    // the same deck drawn right to left, so the lower deck's trekkers walk the other way
    const m = /M([\d.-]+),([\d.-]+) Q([\d.-]+),([\d.-]+) ([\d.-]+),([\d.-]+)/.exec(d)!;
    return `M${m[5]},${m[6]} Q${m[3]},${m[4]} ${m[1]},${m[2]}`;
  };
  return (
    <g transform={transform}>
      <path d={b.drips} stroke={ROOT_DARK} strokeWidth="2.4" strokeLinecap="round" fill="none" />
      <path d={b.ties} stroke={ROOT} strokeWidth="3.4" strokeLinecap="round" fill="none" />
      <path d={b.lower} stroke={ROOT_DARK} strokeWidth="13" strokeLinecap="round" fill="none" />
      <path d={b.lowerTop} stroke={ROOT} strokeWidth="6" strokeLinecap="round" fill="none" />
      <path d={b.upper} stroke={ROOT_DARK} strokeWidth="11" strokeLinecap="round" fill="none" />
      <path d={b.upperTop} stroke={ROOT} strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d={b.upperTop} stroke={ROOT_LIGHT} strokeWidth="1.4" strokeLinecap="round" strokeDasharray="14 9" fill="none" opacity="0.8" />
      <Walkers d={b.walkUp} colors={["#ff7a3d", "#fff2d4", "#e2452f"]} gap={104} animate={animate} />
      <Walkers d={rev(b.walkLow)} colors={["#2f8fd0", "#ffd43b"]} gap={120} animate={animate} />
    </g>
  );
}

/**
 * The waterfall's moving water: pale streaks sliding down the sheet, each on its own beat, with the foam where
 * it lands. The sheet itself and the cliff are drawn by the scene.
 */
export function FallStreaks({ lines, animate = true }: { lines: { d: string; delay: number }[]; animate?: boolean }) {
  return (
    <g>
      {lines.map((l, i) => (
        <path key={i} className={animate ? "fall" : undefined} style={{ animationDelay: `${l.delay}s` }} d={l.d} stroke="#c9edf0" strokeWidth={i === 1 ? 6 : 4.5} strokeLinecap="round" strokeDasharray="26 38" fill="none" opacity="0.95" />
      ))}
    </g>
  );
}

/** Mist where the fall lands: soft pale puffs that rise, widen and fade, one after another. */
export function FallMist({ cx, cy, animate = true }: { cx: number; cy: number; animate?: boolean }) {
  return (
    <g>
      <ellipse cx={cx} cy={cy + 6} rx="74" ry="15" fill="#fff" opacity="0.55" />
      {Array.from({ length: 5 }, (_, i) => (
        <ellipse key={i} className={animate ? "smoke mist" : undefined} cx={cx + (i - 2) * 22} cy={cy - 4} rx={30 + (i % 2) * 8} ry="12" fill="#fff" style={{ animationDelay: `${i * -1.1}s` }} />
      ))}
    </g>
  );
}

/**
 * A Dawki boat on water so clear that its shadow lies on the riverbed below it. Waterline centre at (0, 0);
 * the boat bobs while its shadow stays put.
 */
export function DawkiBoat({ transform, animate = true }: { transform: string; animate?: boolean }) {
  return (
    <g transform={transform}>
      <path d="M-84,36 L-70,52 H62 L90,32Z" fill="#14736f" opacity="0.6" />
      <g className={animate ? "bob" : undefined}>
        <path d="M-88,-14 L-72,6 H60 L92,-18Z" fill="#e8742a" />
        <path d="M-86,-10 L-76,0 H66 L88,-14Z" fill="#f6e3b4" />
        <path d="M-72,6 H60 L56,12 H-66Z" fill="#a8481a" />
        {/* a blue tarp over the seats, two passengers under it, the boatman at the back */}
        <path d="M-50,-18 L-40,-52 H26 L36,-18Z" fill="#2f78d0" />
        <path d="M-6,-18 L-2,-52 H26 L36,-18Z" fill="#245fa8" />
        <circle cx="-28" cy="-26" r="6" fill="#2a1d2e" />
        <circle cx="-10" cy="-26" r="6" fill="#2a1d2e" />
        <path d="M-35,-22 h14 v8 h-14Z M-17,-22 h14 v8 h-14Z" fill="#ff7a3d" />
        <path d="M-62,-14 V-46" stroke="#2a1d2e" strokeWidth="3.4" strokeLinecap="round" />
        <circle cx="-62" cy="-52" r="6.5" fill="#2a1d2e" />
        <path d="M-69,-44 H-55 V-14 H-69Z" fill="#fffaee" />
      </g>
      {/* ripples spreading from the hull */}
      <g fill="none" stroke="#e8fbf8" strokeWidth="2.4" strokeLinecap="round" opacity="0.7">
        <path className={animate ? "glint" : undefined} d="M-112,8 H-96 M104,6 H128" />
        <path className={animate ? "glint" : undefined} style={{ animationDelay: "-2s" }} d="M-130,18 H-112 M118,16 H146" />
      </g>
    </g>
  );
}

/** A tuft of fern and banana leaves, foot at (x, y). The leaves sway as if rain were brushing them. */
export function Fern({ x, y, h = 100, fill = "#0f3d2e", animate = true, flip = false, phase = 0 }: { x: number; y: number; h?: number; fill?: string; animate?: boolean; flip?: boolean; phase?: number }) {
  const s = flip ? -1 : 1;
  const leaf = (a: number, len: number) => {
    const ex = Math.sin((a * Math.PI) / 180) * len, ey = -Math.cos((a * Math.PI) / 180) * len;
    const nx = -Math.cos((a * Math.PI) / 180) * len * 0.1, ny = -Math.sin((a * Math.PI) / 180) * len * 0.1;
    const f = (n: number) => n.toFixed(1);
    return `M0,0 Q${f(ex * 0.45 + nx * 3)},${f(ey * 0.55 + ny * 3)} ${f(ex)},${f(ey)} Q${f(ex * 0.55 - nx * 3)},${f(ey * 0.45 - ny * 3)} 0,0Z`;
  };
  const angles = [-64, -38, -16, 8, 30, 56];
  return (
    <g transform={`translate(${x} ${y}) scale(${s} 1)`}>
      <g className={animate ? "sway" : undefined} style={{ animationDelay: `${phase * -1.3}s` }}>
        {angles.map((a, i) => (
          <path key={a} d={leaf(a, h * (0.72 + rnd(91 + phase, i) * 0.4))} fill={fill} />
        ))}
      </g>
    </g>
  );
}

/**
 * Rain slanting across the whole picture. Two stacked copies of the same streaks slide down one copy's height
 * and start again, so the loop never shows a seam. Hidden unless the page may move.
 */
export function Rain({ n = 46 }: { n?: number }) {
  const streaks = Array.from({ length: n }, (_, i) => {
    const x = -80 + rnd(97, i) * 1360, y = rnd(98, i) * 600, len = 16 + rnd(99, i) * 20;
    return `M${x.toFixed(0)},${y.toFixed(0)} l${(-len * 0.22).toFixed(1)},${len.toFixed(1)}`;
  }).join(" ");
  return (
    <g className="rain" stroke="#eaf8f6" strokeWidth="1.6" strokeLinecap="round" opacity="0.38">
      <path d={streaks} />
      <path d={streaks} transform="translate(0 600)" />
    </g>
  );
}
