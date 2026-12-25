import type { CSSProperties } from "react";
import { DAL_CABLE } from "./shapes/dal";

/**
 * A Dal Lake houseboat: a cedar hull, carved walnut trim, a row of warm windows, a snow-loaded roof
 * and smoke from the bukhari stove. Drawn with its waterline centre at (0, 0); place it with `transform`.
 */
export function Houseboat({ transform, smoke = true, windows = 7 }: { transform: string; smoke?: boolean; windows?: number }) {
  const w = 200;
  return (
    <g transform={transform}>
      {/* window light on the water */}
      <g className="glint" stroke="#ffd43b" strokeWidth="3" strokeLinecap="round" opacity="0.45">
        {Array.from({ length: windows }, (_, i) => {
          const x = -w / 2 + 18 + (i * (w - 36)) / (windows - 1);
          return <path key={i} d={`M${x - 6} ${10 + (i % 2) * 6}h12`} />;
        })}
      </g>
      <rect x={-w / 2 - 10} y="-14" width={w + 20} height="14" fill="#3b2216" />
      <rect x={-w / 2} y="-50" width={w} height="36" fill="#7a4126" />
      <rect x={-w / 2} y="-54" width={w} height="6" fill="#e0a82e" />
      {Array.from({ length: windows }, (_, i) => {
        const x = -w / 2 + 12 + (i * (w - 36)) / (windows - 1);
        return <rect key={i} x={x} y="-42" width="12" height="16" rx="5" fill="#ffd43b" />;
      })}
      {/* front verandah posts */}
      <path d={`M${w / 2},-50h22v36h-4v-32h-14v32h-4Z`} fill="#5a2f1b" />
      <rect x={-w / 2 - 6} y="-64" width={w + 34} height="10" fill="#46525c" />
      <rect x={-w / 2 - 8} y="-70" width={w + 38} height="8" rx="4" fill="#f4f8fa" />
      <rect x={-w / 2 + 34} y="-92" width="10" height="24" fill="#3b2216" />
      {smoke && (
        <g fill="#e6eef0">
          {[0, 1, 2].map((i) => (
            <circle key={i} className="smoke" cx={-w / 2 + 39} cy="-100" r={7 + i * 2} style={{ animationDelay: `${i * 1.6}s` }} />
          ))}
        </g>
      )}
    </g>
  );
}

/**
 * A shikara: the long, low Kashmiri boat with a red canopy and a cushioned seat. The boatman stands
 * at the stern with a heart-shaped paddle that strokes the water. Waterline centre at (0, 0).
 */
export function Shikara({ transform, still = false }: { transform: string; still?: boolean }) {
  return (
    <g transform={transform}>
      <g className={still ? undefined : "bob"}>
        {/* wake */}
        <g className={still ? undefined : "glint"} stroke="#cfe3f4" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.7">
          <path d="M-120 8 h26 M-150 16 h34 M96 10 h18" />
        </g>
        {/* canopy posts and roof with its fringe */}
        <path d="M-40,-6V-40 M40,-6V-40" stroke="#3b2216" strokeWidth="4" />
        <path d="M-54,-38 Q0,-54 54,-38 L54,-32 Q0,-46 -54,-32Z" fill="#c8452e" />
        <path d="M-54,-32 Q0,-46 54,-32" stroke="#ffd43b" strokeWidth="3" strokeDasharray="4 5" fill="none" />
        <rect x="-34" y="-18" width="68" height="12" rx="4" fill="#2f6fd0" />
        <rect x="-34" y="-18" width="68" height="4" rx="2" fill="#ffd43b" />
        {/* hull: long and low, rising to a point at both ends */}
        <path d="M-96,-16 Q-70,4 0,4 Q70,4 100,-20 L92,-8 Q60,-6 0,-6 Q-62,-6 -88,-6Z" fill="#5a2f1b" />
        <path d="M-90,-8 Q-60,-6 0,-6 Q60,-6 94,-10" stroke="#e0a82e" strokeWidth="2" fill="none" />
        {/* the boatman */}
        <g transform="translate(-72 -8)">
          <path d="M-7,0 L-5,-26 H5 L7,0Z" fill="#46525c" />
          <circle cy="-32" r="6" fill="#c98b62" />
          <path d="M-7,-34 Q0,-44 7,-34Z" fill="#3b2216" />
          <g className={still ? undefined : "paddle"} style={{ transformOrigin: "0px -20px" } as CSSProperties}>
            <path d="M0,-20 L26,22" stroke="#3b2216" strokeWidth="3" strokeLinecap="round" />
            <path d="M26,22 c-6,-2 -10,6 -4,10 l6,4 l4,-6 c4,-6 -2,-10 -6,-8Z" fill="#3b2216" />
          </g>
        </g>
      </g>
    </g>
  );
}

const CABIN_COLOURS = ["#c8452e", "#ffd43b", "#2f6fd0", "#c8452e", "#ffd43b"];

/**
 * The Gulmarg gondola: two cables up the slope, cabins climbing one and coming down the other.
 * Each cabin sits at its own point along the cable (`--f`); with motion allowed they glide in a loop.
 */
export function Gondola({ cabins = 5, animate = true }: { cabins?: number; animate?: boolean }) {
  const { x0, y0, x1, y1 } = DAL_CABLE;
  const gap = 16; // the down cable hangs this far below the up cable
  const one = (dir: 1 | -1, i: number) => {
    const f = (i + (dir === 1 ? 0.2 : 0.3)) / cabins;
    const [sx, sy] = dir === 1 ? [x0, y0] : [x1, y1 + gap];
    const [dx, dy] = dir === 1 ? [x1 - x0, y1 - y0] : [x0 - x1, y0 - y1];
    const style = { "--dx": `${dx}px`, "--dy": `${dy}px`, "--f": f } as CSSProperties;
    return (
      <g key={`${dir}${i}`} transform={`translate(${sx} ${sy})`}>
        <g className={animate ? "cabin" : "cabin-still"} style={style}>
          <path d="M0,0 V8" stroke="#1d2b44" strokeWidth="2" />
          <rect x="-8" y="8" width="16" height="14" rx="3" fill={CABIN_COLOURS[(i + (dir === 1 ? 0 : 2)) % CABIN_COLOURS.length]} />
          <rect x="-5" y="11" width="10" height="5" rx="1.5" fill="#eaf2ff" />
        </g>
      </g>
    );
  };
  return (
    <g>
      <path d={`M${x0} ${y0} L${x1} ${y1} M${x0} ${y0 + gap} L${x1} ${y1 + gap}`} stroke="#1d2b44" strokeWidth="2" />
      {Array.from({ length: cabins }, (_, i) => one(1, i))}
      {Array.from({ length: cabins }, (_, i) => one(-1, i))}
    </g>
  );
}
