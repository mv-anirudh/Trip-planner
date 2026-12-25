import { rnd } from "../shapes";

/** A rainforest canopy silhouette from x0 to x1 on the line y: overlapping round crowns, highest where `peak` says (0 to 1). */
function canopy(x0: number, x1: number, y: number, h: number, seed: number, n: number, peak = 0.5) {
  const pts = Array.from({ length: n + 1 }, (_, i) => {
    const u = i / n;
    const rise = u < peak ? Math.sin((u / peak) * (Math.PI / 2)) : Math.cos(((u - peak) / (1 - peak)) * (Math.PI / 2));
    return [x0 + (x1 - x0) * u, y - h * rise * (0.86 + 0.14 * rnd(seed, i))];
  });
  return `M${x0},${y} ` + pts.slice(1).map(([x, py], i) => {
    const r = (Math.hypot(x - pts[i][0], py - pts[i][1]) * 0.56).toFixed(1);
    return `A${r},${r} 0 0 1 ${x.toFixed(1)},${py.toFixed(1)}`;
  }).join(" ") + "Z";
}

/**
 * The Andamans on a clear day: open sea, low forested islands on the horizon, a rainforest headland with its own
 * strip of sand, a turquoise bay and a white beach curving across the front. Shared by the hero and the link preview.
 */
export function radhanagarShapes(bottom = 900) {
  return {
    sea: `M-60,${bottom} L-60,404 H1260 V${bottom}Z`,
    farIsles: `${canopy(300, 470, 406, 26, 5, 11, 0.4)} ${canopy(960, 1210, 406, 34, 8, 14, 0.6)}`,
    headBack: canopy(640, 1010, 432, 104, 11, 15, 0.72),
    headFront: canopy(676, 1010, 440, 72, 23, 17, 0.8),
    headSand: "M628,440 C680,428 860,430 1016,436 C960,452 720,454 628,440Z",
    bay: `M-60,${bottom} L-60,470 C180,452 380,486 620,466 S1040,452 1260,470 L1260,${bottom}Z`,
    coral: "M250,506 c16,-12 38,-8 48,4 c18,-6 32,4 28,12 h-80Z M560,496 c12,-9 30,-7 38,3 c14,-5 24,3 21,9 h-62Z M900,500 c14,-10 34,-8 42,3 c14,-5 26,3 22,11 h-68Z",
    shallows: `M-60,${bottom} L-60,522 C160,508 380,548 600,530 S1020,498 1260,516 L1260,${bottom}Z`,
    foam: "M-60,548 C160,536 380,574 600,556 S1020,522 1260,540",
    beach: `M-60,${bottom} L-60,552 C160,540 380,578 600,560 S1020,526 1260,544 L1260,${bottom}Z`,
    dune: `M-60,${bottom} L-60,590 C200,578 440,606 700,590 S1080,566 1260,580 L1260,${bottom}Z`,
    ripples: "M120 436 h60 M360 448 h80 M540 440 h40 M1080 446 h90 M700 482 h70 M420 516 h60 M1040 488 h50",
  };
}
