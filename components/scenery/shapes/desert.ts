import { ridgePath, rnd } from "../shapes";

/** A row of square crenellations along y, from x0 to x1: the teeth on top of a fort wall. */
function crenels(x0: number, x1: number, y: number, w = 7, h = 6) {
  let d = "";
  for (let x = x0; x + w <= x1 + 0.1; x += w * 2) d += `M${x},${y}h${w}v${-h}h${-w}Z`;
  return d;
}

/**
 * Jaisalmer Fort in outline, its base centre at (0, 0): the hill, the long wall with its round bastions, the
 * palace stepping up behind and the chhatri domes. Shared by the hero, the trip list and the link preview.
 */
export function fortShapes() {
  const xs = [-196, -130, -65, 0, 65, 130, 196];
  const top = (i: number) => -132 - (i % 2) * 12;
  return {
    hill: "M-310,0 C-270,-24 -214,-38 -170,-42 H170 C214,-38 270,-24 310,0Z",
    wall: `M-196,-38 V-118 H196 V-38Z ${crenels(-196, 196, -118, 8, 6)}`,
    towers: xs.map((x, i) => `M${x - 18},-38 V${top(i)} H${x + 18} V-38Z ${crenels(x - 18, x + 18, top(i), 6, 6)}`).join(" "),
    towerShade: xs.map((x, i) => `M${x + 2},-38 V${top(i)} H${x + 18} V-38Z`).join(" "),
    palace: `M-112,-118 V-178 H112 V-118Z M-72,-178 V-218 H72 V-178Z M-28,-218 V-266 H28 V-218Z ${crenels(-72, 72, -218, 8, 6)} ${crenels(-28, 28, -266, 7, 6)}`,
    palaceShade: "M54,-118 V-178 H112 V-118Z M30,-178 V-218 H72 V-178Z M4,-218 V-266 H28 V-218Z",
    domes: [-92, 92].map((x) => `M${x - 15},-178 V-192 Q${x},-222 ${x + 15},-192 V-178Z`).join(" ") + " M-28,-266 Q0,-306 28,-266Z",
    /** rows of window lights: path, in the order they come on */
    lamps: ["M-182,-84 H182", "M-98,-146 H98", "M-56,-200 H56", "M0,-240 H0.1"],
    /** the same lights as small squares, for renderers that ignore dashed strokes (the link preview) */
    lampDots: [[-182, 182, -84], [-98, 98, -146], [-56, 56, -200], [0, 0, -240]]
      .map(([a, b, y]) => Array.from({ length: Math.floor((b - a) / 17) + 1 }, (_, i) => `M${a + i * 17 - 2.5},${y - 2.5}h5v5h-5Z`).join(" "))
      .join(" "),
  };
}

/**
 * The Thar at dusk: pale far dunes, the near dunes rippled with wind lines, the crest the camel caravan
 * walks along, and the dune the camp stands on. Shared by the hero, the trip list and the link preview.
 */
export function desertShapes(bottom = 900) {
  const ripples = (y: number, n: number, seed: number) =>
    Array.from({ length: n }, (_, i) => {
      const x = 40 + ((i + rnd(seed, i) * 0.7) * 1160) / n;
      return `M${x.toFixed(0)},${(y + rnd(seed, i + 9) * 34).toFixed(0)} h${(36 + rnd(seed, i + 3) * 60).toFixed(0)}`;
    }).join(" ");
  return {
    far: ridgePath({ y: 468, amp: 26, seed: 301, bumps: 3, bottom }),
    mid: ridgePath({ y: 500, amp: 22, seed: 307, bumps: 2, bottom }),
    midRipples: ripples(512, 9, 311),
    crest: `M-60,${bottom} L-60,538 C200,522 420,530 640,524 S1020,528 1260,520 L1260,${bottom}Z`,
    near: `M-60,${bottom} L-60,552 C140,532 330,544 520,554 S900,534 1260,548 L1260,${bottom}Z`,
    nearRipples: ripples(566, 8, 317),
  };
}
