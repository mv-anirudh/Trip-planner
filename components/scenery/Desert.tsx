import type { CSSProperties } from "react";
import { fortShapes } from "./shapes/desert";

const BRICK = "#8c3338";
const BRICK_SHADE = "#6c2530";

/**
 * Jaisalmer Fort, base centre at (0, 0). The window lights come on one row at a time, from the wall up,
 * and a flag flies from the top of the palace.
 */
export function JaisalmerFort({ transform, animate = true }: { transform: string; animate?: boolean }) {
  const f = fortShapes();
  const lamp = (i: number, d: string) => (
    <path
      key={i}
      className={animate ? "lamp" : undefined}
      style={{ "--i": i } as CSSProperties}
      d={d}
      stroke="#ffd43b"
      strokeWidth={i === 3 ? 6 : 5}
      strokeLinecap="round"
      strokeDasharray="0.1 17"
      fill="none"
    />
  );
  return (
    <g transform={transform}>
      <path d={f.hill} fill="#6a2330" />
      <path d={f.palace} fill={BRICK} />
      <path d={f.palaceShade} fill={BRICK_SHADE} />
      <path d={f.domes} fill={BRICK} />
      <path d={f.wall} fill={BRICK} />
      <path d={f.towers} fill={BRICK} />
      <path d={f.towerShade} fill={BRICK_SHADE} />
      {f.lamps.map((d, i) => lamp(i, d))}
      <path d="M0,-306 V-340" stroke="#3b1722" strokeWidth="3.5" strokeLinecap="round" />
      <path className={animate ? "ribbon" : undefined} style={{ transformOrigin: "0px -332px" }} d="M1,-340 L34,-331 L1,-322Z" fill="#ff7a3d" />
    </g>
  );
}

/**
 * A camel walking right with a rider on its hump, feet on y = 0, centre at x = 0. Drawn as a silhouette
 * so a caravan reads against the dunes at any size; the rider's turban is the one spot of colour.
 */
export function Camel({ transform, turban = "#ff7a3d", still = false, phase = 0 }: { transform: string; turban?: string; still?: boolean; phase?: number }) {
  return (
    <g transform={transform}>
      <g className={still ? undefined : "plod"} style={{ "--p": phase } as CSSProperties}>
        <g fill="#2a1230" stroke="#2a1230">
          {/* legs */}
          <path d="M-30,-40 L-33,0 M-20,-40 L-14,0 M24,-40 L28,0 M33,-42 L40,-2" strokeWidth="6" strokeLinecap="round" fill="none" />
          {/* body and the hump */}
          <path d="M-46,-54 C-46,-68 -32,-74 -20,-68 C-18,-90 8,-92 12,-68 C26,-72 40,-68 42,-56 C42,-42 28,-38 8,-38 H-24 C-38,-38 -46,-42 -46,-54Z" strokeWidth="0" />
          {/* neck and head */}
          <path d="M30,-62 C38,-78 42,-96 46,-110 L58,-108 C56,-96 54,-80 48,-58Z" strokeWidth="0" />
          <path d="M44,-110 C48,-120 64,-120 74,-113 C79,-110 78,-104 72,-104 L60,-101 C52,-99 43,-103 44,-110Z" strokeWidth="0" />
          {/* tail */}
          <path d="M-46,-56 q-9,8 -7,24" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          {/* the rider */}
          <path d="M-8,-84 L-6,-108 H6 L8,-84Z" strokeWidth="0" />
        </g>
        <path d="M-12,-76 H14 L10,-66 H-8Z" fill="#c8453b" />
        <circle cx="0" cy="-116" r="7.5" fill="#2a1230" />
        <path d="M-8,-118 Q0,-130 8,-118 Q0,-114 -8,-118Z" fill={turban} />
      </g>
    </g>
  );
}

/**
 * A Sam desert-camp hut: round walls, a thatched cone roof and a lit doorway. Centre of its floor at (0, 0).
 */
export function CampHut({ transform, body = "#d98a45", roof = "#5a2a30" }: { transform: string; body?: string; roof?: string }) {
  return (
    <g transform={transform}>
      <ellipse cy="-12" rx="62" ry="34" fill="#ffd43b" opacity="0.14" />
      <path d="M-34,0 V-36 H34 V0Z" fill={body} />
      <path d="M8,0 V-36 H34 V0Z" fill="#a85f2f" />
      <path d="M-46,-34 L0,-86 L46,-34Z" fill={roof} />
      <path d="M-16,0 V-22 Q-16,-30 -8,-30 H-4 Q4,-30 4,-22 V0Z" fill="#ffd43b" />
      <path d="M-34,-4 H34" stroke="#f4d9a8" strokeWidth="3" strokeLinecap="round" opacity="0.55" />
    </g>
  );
}

/** A campfire, centre of its logs at (0, 0): three flames that flicker. */
export function Campfire({ transform, still = false }: { transform: string; still?: boolean }) {
  return (
    <g transform={transform}>
      <circle cy="-14" r="40" fill="#ffb347" opacity="0.18" />
      <g className={still ? undefined : "flame"}>
        <path d="M-12,0 C-18,-16 -6,-24 -6,-40 C4,-30 8,-18 4,-8 C10,-12 12,-8 12,0Z" fill="#ff7a3d" />
        <path d="M-6,0 C-9,-10 -2,-16 -1,-26 C6,-18 8,-8 6,0Z" fill="#ffd43b" />
      </g>
      <path d="M-22,2 L18,-6 M-18,-6 L22,2" stroke="#3b1722" strokeWidth="6" strokeLinecap="round" />
    </g>
  );
}

/** A khejri tree: a flat-topped thorn tree, the shade of the Thar. Foot of its trunk at (0, 0). */
export function Khejri({ transform, fill = "#2a1230" }: { transform: string; fill?: string }) {
  return (
    <g transform={transform}>
      <path d="M-3,0 C-2,-24 -6,-40 -22,-56 L-17,-59 C-8,-50 -3,-42 0,-34 C2,-46 8,-54 20,-62 L24,-58 C10,-48 6,-34 5,0Z" fill={fill} />
      <path d="M-46,-58 C-40,-80 -8,-82 0,-72 C10,-86 40,-82 46,-62 C34,-66 18,-62 0,-62 C-18,-62 -34,-66 -46,-58Z" fill={fill} />
    </g>
  );
}
