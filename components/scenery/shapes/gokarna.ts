import { rnd } from "../shapes";

type P = [number, number];
const f = (v: number) => v.toFixed(1);

/**
 * One cove between two headlands: the water's edge runs from the far tip `a`, in to `depth`, and out to the near
 * tip `b`. `out` pushes the whole edge into the sea, for the foam and the shallows.
 */
const cove = (a: P, b: P, depth: number, out = 0) => {
  const h = b[1] - a[1];
  return `M${f(a[0] - out)},${f(a[1])} C${f(depth - out)},${f(a[1] + h * 0.12)} ${f(depth - out)},${f(a[1] + h * 0.68)} ${f(b[0] - out)},${f(b[1] + out * 0.12)} H2100 V${a[1]}Z`;
};

/** The palm groves behind a beach, from the back of the sand to the right. */
const grove = (a: P, b: P, depth: number) => {
  const h = b[1] - a[1];
  return `M${f(depth + h * 0.3)},${a[1]} C${f(depth + h * 0.9)},${f(a[1] + h * 0.2)} ${f(depth + h * 1.2)},${f(a[1] + h * 0.6)} ${f(depth + h * 0.7)},${b[1]} H2100 V${a[1]}Z`;
};

/** A headland with its foot on `y`: it climbs from the tip `x` to height `h` and runs off to the right. `s` is its scale. */
const headland = (x: number, y: number, h: number, s: number, seed: number) => {
  let d = `M${f(x - 16 * s)},${y} C${f(x - 4 * s)},${f(y - h * 0.62)} ${f(x + 34 * s)},${f(y - h * 0.5)} ${f(x + 74 * s)},${f(y - h * 0.72)}`;
  // low, round treetops along the crest
  const w = 58 * s;
  let px = x + 74 * s, py = y - h * 0.72;
  for (let i = 0; px < 2100; i++) {
    const nx = px + w * (0.8 + rnd(seed, i) * 0.5);
    const ny = y - h * (0.9 + 0.16 * Math.sin(i * 0.7 + seed) + 0.1 * rnd(seed, i + 40));
    d += ` Q${f((px + nx) / 2)},${f(Math.min(py, ny) - h * 0.24)} ${f(nx)},${f(ny)}`;
    px = nx; py = ny;
  }
  return `${d} V${y}Z`;
};

/** The bare red laterite at the headland's foot, broken along its top edge. */
const cliff = (x: number, y: number, h: number, s: number, seed: number) => {
  let d = `M${f(x - 18 * s)},${y + 1} L${f(x - 9 * s)},${f(y - h * 0.4)}`;
  for (let i = 1; i <= 9; i++) d += ` L${f(x + (i * 30 - 9) * s)},${f(y - h * (0.5 - i * 0.045 + rnd(seed, i) * 0.12))}`;
  return `${d} L${f(x + 300 * s)},${y + 1}Z`;
};

const rocks = (x: number, y: number, s: number) =>
  `M${f(x - 44 * s)},${f(y + 3 * s)} l${f(7 * s)},${f(-11 * s)} l${f(11 * s)},${f(-2 * s)} l${f(9 * s)},${f(13 * s)}Z M${f(x - 66 * s)},${f(y + 5 * s)} l${f(6 * s)},${f(-6 * s)} l${f(8 * s)},${f(1 * s)} l${f(4 * s)},${f(5 * s)}Z`;

/** The headlands, far to near: Kudle hill, the one before Om, Dolphin Point and the boulders before Paradise. */
const HEADS = [
  { x: 588, y: 424, h: 15, s: 0.34, seed: 3, green: "#5b8b62", red: "#c07352" },
  { x: 572, y: 448, h: 21, s: 0.5, seed: 8, green: "#3f7d57", red: "#bd6545" },
  { x: 548, y: 502, h: 32, s: 0.78, seed: 14, green: "#2c6f4b", red: "#b5563a" },
  { x: 522, y: 558, h: 38, s: 1, seed: 21, green: "#1f6142", red: "#a94a31" },
] as const;

/** The small white temple tower at the far end of Main Beach, its foot at (0, 0). */
export const templeShapes = {
  tower: "M-9,0 V-9 H-7 V-15 H-5 V-20 H5 V-15 H7 V-9 H9 V0Z",
  dome: "M-5,-20 Q-5,-27 0,-29 Q5,-27 5,-20Z",
  flag: "M0,-29 V-40 L9,-37 L0,-34",
};

/**
 * Gokarna just after sunrise, looking north from the cliff above Paradise Beach: five coves one behind the other,
 * each closed by a red headland, with the temple at the far end. Shared by the hero, the card and the link preview.
 */
export function gokarnaShapes(bottom = 1000) {
  const far: P = [640, 403];
  const tip = HEADS.map((h): P => [h.x, h.y]);
  const om: P = [606, 474];
  const end: P = [488, 640];
  /** far to near: Main Beach, Kudle, Om's two bays, Half Moon, Paradise */
  const coves: [P, P, number][] = [[far, tip[0], 634], [tip[0], tip[1], 676], [tip[1], om, 690], [om, tip[2], 700], [tip[2], tip[3], 712], [tip[3], end, 742]];
  const edge = (out: number) => coves.map(([a, b, d], i) => cove(a, b, d, out * [0.22, 0.34, 0.5, 0.6, 0.8, 1][i]));
  const shallows = edge(34), foam = edge(9), sand = edge(0);
  return {
    sea: `M-900,400 H2100 V${bottom} H-900Z`,
    seaNear: `M-900,470 C-500,462 -100,480 260,470 S900,462 1240,472 S1800,464 2100,470 V${bottom} H-900Z`,
    /** kept to the coast's side, so none runs behind the title or the home page's small text */
    ripples: "M330 418 h44 M440 432 h50 M352 456 h70 M390 520 h46 M330 546 h60 M420 552 h40 M340 612 h70 M396 640 h50 M330 672 h60 M60 700 h90 M200 716 h70",
    /** each cove with the headland that closes its near end, so they can be painted far to near */
    coves: sand.map((d, i) => ({ sand: d, foam: foam[i], shallows: shallows[i], grove: grove(...coves[i]) })),
    heads: HEADS.map((h) => ({ hill: headland(h.x, h.y, h.h, h.s, h.seed), cliff: cliff(h.x, h.y, h.h, h.s, h.seed + 5), rocks: rocks(h.x, h.y, h.s), green: h.green, red: h.red })),
    omRock: "M588,476 l6,-10 l9,-4 l10,5 l8,9Z",
    /** the cliff in front, with the path along its top */
    front: `M470,${bottom} C466,780 462,716 478,672 C492,650 540,646 596,642 C700,634 830,618 960,612 S1500,596 2100,590 V${bottom}Z`,
    frontRed: `M470,${bottom} C466,780 462,716 478,672 L498,684 L506,712 L526,722 L530,760 L552,778 L556,${bottom}Z`,
    path: `M548,646 C590,650 604,664 640,676 C720,700 800,716 830,760 C850,800 846,850 840,${bottom} H980 C984,820 960,752 890,714 C820,682 700,666 640,652 C616,646 600,642 584,643Z`,
    grass: "M520,662 l-4,-13 M524,662 l2,-15 M530,663 l7,-11 M720,652 l-4,-13 M725,652 l2,-15 M731,652 l7,-11 M1010,634 l-4,-13 M1015,634 l2,-15 M1021,634 l7,-11",
  };
}
