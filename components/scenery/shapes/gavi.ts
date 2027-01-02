import { ridgePath, rnd } from "../shapes";

type P = [number, number];

/** Height of the line through `pts` at x. */
const at = (pts: P[], x: number) => {
  const i = Math.max(1, pts.findIndex((p) => p[0] >= x));
  const [a, b] = [pts[i - 1], pts[i]];
  return a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0]);
};

const disc = (x: number, y: number, r: number) => `M${Math.round(x - r)},${Math.round(y)}a${r},${r} 0 1,0 ${2 * r},0a${r},${r} 0 1,0 ${-2 * r},0`;

/** Rainforest treetops under a hill's outline: one path per tone, each crown lit on its upper left. */
function canopy(line: P[], x0: number, x1: number, rows: number, seed: number, gap = 42, size = 26) {
  let base = "", mid = "", lit = "";
  for (let r = 0; r < rows; r++)
    for (let x = x0 + (r % 2) * (gap / 2), k = 0; x <= x1; x += gap, k++) {
      const px = x + (rnd(seed + r, k) - 0.5) * 16, py = at(line, Math.min(x1, Math.max(x0, px))) + r * gap * 0.72 + rnd(seed + r, k + 50) * 12, R = Math.round(size * (0.8 + rnd(seed + r, k + 90) * 0.45));
      if ((r + k) % 3) base += disc(px, py, R);
      else mid += disc(px, py, R);
      lit += disc(px - R * 0.28, py - R * 0.34, Math.round(R * 0.48));
    }
  return { base, mid, lit };
}

const LEFT: P[] = [[-900, 424], [-420, 432], [0, 418], [230, 436], [350, 470], [424, 556], [492, 652]];
const RIGHT: P[] = [[716, 652], [784, 556], [856, 470], [960, 434], [1180, 414], [1620, 430], [2100, 420]];
const FRONT: P[] = [[-900, 800], [200, 792], [420, 826], [600, 842], [800, 826], [1000, 790], [2100, 800]];

/**
 * Gavi at first light: the Kakki reservoir between forest hills, the dam with the road along its top, and the grass
 * and stream below it. Shared by the hero, the card and the link preview.
 */
export function gaviShapes(bottom = 900) {
  const hill = (l: P[]) => `M${l[0][0]},${bottom} ${l.map((p) => `L${p[0]},${p[1]}`).join(" ")} V${bottom}Z`;
  return {
    far: ridgePath({ y: 350, amp: 58, seed: 811, x0: -900, x1: 2100, bumps: 7, bottom }),
    mid: ridgePath({ y: 392, amp: 34, seed: 823, x0: -900, x1: 2100, bumps: 9, bottom }),
    water: `M-900,424 H2100 V${bottom} H-900Z`,
    ripples: "M392,438 h46 M470,452 h70 M600,436 h54 M690,456 h64 M780,442 h40 M560,464 h40",
    /** the dam's face, the shade on its far half and the walkway along the top */
    dam: "M338,478 H868 L744,664 H464Z",
    damShade: "M640,478 H868 L744,664 H620Z",
    joints: "M410,490 L502,660 M480,490 L542,660 M550,490 L578,660 M690,490 L654,660 M760,490 L692,660",
    stains: "M446,494 v40 M522,494 v66 M590,494 v34 M664,494 v58 M724,494 v36 M800,494 v24",
    deck: "M330,472 H876 V484 H330Z",
    posts: Array.from({ length: 22 }, (_, i) => `M${344 + i * 25},472 v-9`).join(" "),
    rail: "M336,463 H870",
    left: hill(LEFT),
    right: hill(RIGHT),
    leftTrees: canopy(LEFT, -420, 484, 7, 41),
    rightTrees: canopy(RIGHT, 724, 1620, 7, 67),
    grass: `M-900,690 C-200,676 260,668 600,656 S1400,684 2100,690 V${bottom} H-900Z`,
    grassLight: `M-900,724 C0,704 360,716 620,700 S1400,716 2100,724 V${bottom} H-900Z`,
    stream: `M572,658 H634 C640,684 570,694 560,716 C548,746 640,762 634,800 C630,836 600,860 610,${bottom} H430 C440,850 500,820 502,792 C504,766 456,750 480,712 C496,688 574,682 572,658Z`,
    front: canopy(FRONT, -420, 1620, 3, 97, 58, 40),
    frontFill: hill(FRONT),
  };
}

/** The bus in flat shapes for the link preview, which can't use the component. Wheels at (0, 0), heading right. */
export const gaviBusShapes = [
  { d: "M-68,-9 V-56 Q-68,-63 -61,-63 H56 Q64,-63 66,-54 L69,-30 V-9Z", fill: "#c62f20" },
  { d: "M-68,-30 V-56 Q-68,-63 -61,-63 H56 Q64,-63 66,-54 L69,-30Z", fill: "#f9dc92" },
  { d: "M-61,-55 h17 v17 h-17Z M-40,-55 h17 v17 h-17Z M-19,-55 h17 v17 h-17Z M2,-55 h17 v17 H2Z M23,-55 h15 v17 h-15Z", fill: "#3b2c28" },
  { d: "M48,-55 H59 L64,-36 H48Z", fill: "#bfe5ee" },
  { d: `${disc(-42, -9, 10)} ${disc(42, -9, 10)}`, fill: "#1d1b18" },
];
