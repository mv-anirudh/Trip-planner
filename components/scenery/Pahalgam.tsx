import type { CSSProperties } from "react";
import { rnd } from "./shapes";

/**
 * A Pahalgam union taxi with a roof rack and snow on it, wheels on the road at (0, 0), facing right.
 */
export function UnionTaxi({ transform }: { transform: string }) {
  return (
    <g transform={transform}>
      <path d="M38,-20 L92,-30 L92,-6Z" fill="#ffe27a" opacity="0.35" />
      <path d="M-38,-8 V-34 Q-38,-40 -32,-40 H10 L24,-24 L38,-21 V-8Z" fill="#f4f1e8" />
      <path d="M-38,-18 H38 V-12 H-38Z" fill="#e2452f" />
      <path d="M-32,-35 h16 v11 h-16Z M-12,-35 h18 L17,-24 H-12Z" fill="#2f4a6e" />
      <path d="M-32,-43 H6" stroke="#3b2216" strokeWidth="3" strokeLinecap="round" />
      <path d="M-34,-44 q8,-8 18,-4 q10,-6 24,4Z" fill="#fff" />
      <rect x="34" y="-19" width="5" height="5" rx="1.5" fill="#ffd43b" />
      {[-22, 22].map((x) => (
        <g key={x}>
          <circle cx={x} cy="-7" r="8" fill="#1d1b18" />
          <circle cx={x} cy="-7" r="3" fill="#c9d6e8" />
        </g>
      ))}
    </g>
  );
}

/** A river boulder wearing a cap of snow, base centre at (x, y). */
export function Boulder({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-30,0 Q-28,-22 -6,-25 Q22,-28 32,0Z" fill="#54627d" />
      <path d="M-26,-10 Q-20,-27 -4,-28 Q18,-30 26,-11 Q14,-17 6,-12 Q-6,-20 -14,-12 Q-20,-14 -26,-10Z" fill="#f6f9ff" />
    </g>
  );
}

/** A six-armed snow crystal centred on (0, 0), radius r. */
const crystal = (r: number) =>
  [0, 60, 120]
    .map((a) => {
      const c = Math.cos((a * Math.PI) / 180), s = Math.sin((a * Math.PI) / 180);
      const p = (u: number, v: number) => `${(u * c - v * s).toFixed(1)},${(u * s + v * c).toFixed(1)}`;
      return `M${p(-r, 0)}L${p(r, 0)}M${p(r * 0.75, -r * 0.28)}L${p(r * 0.45, 0)}L${p(r * 0.75, r * 0.28)}M${p(-r * 0.75, -r * 0.28)}L${p(-r * 0.45, 0)}L${p(-r * 0.75, r * 0.28)}`;
    })
    .join("");

/**
 * Snowfall in three depths: fine far flakes drifting slowly, then bigger and quicker ones, then a few large
 * crystals turning as they come down. Each depth is drawn twice, one screen apart, so its loop has no seam.
 * Without motion the flakes simply hang in the air.
 */
export function Flurry() {
  const depths = [
    { seed: 601, n: 60, r: 1.3, spread: 1, o: 0.55, secs: 24, sway: 7 },
    { seed: 613, n: 34, r: 2.6, spread: 1.6, o: 0.8, secs: 14, sway: 5.5 },
  ];
  return (
    <svg viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
      {depths.map((d) => (
        <g key={d.seed} className="flake-sway" style={{ animationDuration: `${d.sway}s` }}>
          <g className="flurry" style={{ animationDuration: `${d.secs}s` }} fill="#fff" opacity={d.o}>
            {[0, -600].map((dy) =>
              Array.from({ length: d.n }, (_, i) => (
                <circle key={`${dy}${i}`} cx={(rnd(d.seed, i) * 1260 - 30).toFixed(1)} cy={(rnd(d.seed + 2, i) * 600 + dy).toFixed(1)} r={(d.r + rnd(d.seed + 4, i) * d.spread).toFixed(1)} />
              )),
            )}
          </g>
        </g>
      ))}
      <g className="flake-sway" style={{ animationDuration: "4.5s" }}>
        <g className="flurry" style={{ animationDuration: "11s" }} stroke="#fff" strokeWidth="1.8" strokeLinecap="round" fill="none" opacity="0.95">
          {[0, -600].map((dy) =>
            Array.from({ length: 11 }, (_, i) => (
              <g key={`${dy}${i}`} transform={`translate(${(((i + rnd(631, i)) / 11) * 1200).toFixed(1)} ${(rnd(633, i) * 600 + dy).toFixed(1)})`}>
                <path className="crystal" style={{ animationDuration: `${7 + (i % 4) * 2}s` }} d={crystal(7 + rnd(635, i) * 5)} />
              </g>
            )),
          )}
        </g>
      </g>
    </svg>
  );
}

/** The Lidder's moving water: pale dashes running down each current line. */
export function Current({ lines }: { lines: string[] }) {
  return (
    <g stroke="#e6fbff" strokeWidth="3.5" strokeLinecap="round" strokeDasharray="22 42" fill="none" opacity="0.85">
      {lines.map((d, i) => (
        <path key={i} d={d} className="current" style={{ animationDelay: `${i * -0.5}s` } as CSSProperties} />
      ))}
    </g>
  );
}
