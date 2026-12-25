import { ridgePath, rnd } from "../shapes";

/**
 * A living root bridge: two decks of woven fig roots slung between two banks, `w` apart, the left foot of the
 * lower deck at (0, 0). The upper deck stands 68 above it. Shared by the hero, the trip list and the link preview.
 */
export function rootBridgeShapes(w = 296) {
  const lowY = 0, upY = -68, lowSag = 20, upSag = 16;
  const deck = (y0: number, sag: number, dy = 0) => `M0,${y0 + dy} Q${w / 2},${y0 + dy + sag * 2} ${w},${y0 + dy}`;
  const at = (t: number, y0: number, sag: number) => y0 + sag * 4 * t * (1 - t);
  const f = (n: number) => n.toFixed(1);
  // hanging roots that tie the two decks together, a little slanted like real ones
  const ties = Array.from({ length: 9 }, (_, i) => {
    const t = 0.08 + i * 0.105;
    const x = w * t, lean = (rnd(71, i) - 0.5) * 9;
    return `M${f(x)},${f(at(t, upY, upSag))} L${f(x + lean)},${f(at(t, lowY, lowSag))}`;
  }).join(" ");
  // loose roots dangling below the lower deck, some long, some short
  const drips = Array.from({ length: 12 }, (_, i) => {
    const t = 0.05 + i * 0.082;
    const x = w * t, y = at(t, lowY, lowSag), len = 14 + rnd(73, i) * 34;
    return `M${f(x)},${f(y)} q${f((rnd(74, i) - 0.5) * 8)},${f(len * 0.5)} ${f((rnd(75, i) - 0.5) * 6)},${f(len)}`;
  }).join(" ");
  return {
    w,
    lower: deck(lowY, lowSag),
    lowerTop: deck(lowY, lowSag, -5),
    upper: deck(upY, upSag),
    upperTop: deck(upY, upSag, -4),
    /** where the walkers' feet go: a hair above each deck, left to right */
    walkUp: deck(upY, upSag, -9),
    walkLow: deck(lowY, lowSag, -9),
    ties,
    drips,
  };
}

/**
 * Sohra in the clouds: a pale far range, a green nearer range, the dark gorge wall with the waterfall lip on it
 * (the fall's centre line is x = 770), and the river in front. Shared by the hero and the link preview.
 */
export function meghalayaShapes(bottom = 900) {
  const lip = Array.from({ length: 11 }, (_, i) => {
    const x = 566 + i * 40, y = 292 - Math.sin(i * 0.55) * 36 - rnd(81, i) * 6, r = 20 + rnd(82, i) * 12;
    return { x, y, r };
  });
  return {
    far: ridgePath({ y: 410, amp: 86, seed: 77, bumps: 3, bottom }),
    mid: ridgePath({ y: 468, amp: 64, seed: 83, bumps: 4, bottom }),
    wall: `M560,${bottom} L560,336 L600,306 L650,296 L702,264 L770,252 L840,264 L902,284 L960,302 L1012,342 L1012,${bottom}Z`,
    wallShade: `M770,252 L840,264 L902,284 L960,302 L1012,342 L1012,${bottom} L800,${bottom} L808,430 L790,330Z`,
    fall: "M754,252 H788 L800,556 H742Z",
    fallLines: [762, 770, 778].map((x, i) => ({ d: `M${x},258 L${x + (i - 1) * 6},552`, delay: i * -0.37 })),
    lip,
    /** the left and right banks the bridge is slung between; their inner feet are at x = 574 and x = 870 */
    bankL: `M-400,${bottom} L-400,548 C-100,530 200,506 360,490 C430,470 510,466 574,478 L626,${bottom}Z`,
    bankR: `M1600,${bottom} L1600,548 C1400,530 1200,512 1060,490 C990,470 920,468 870,478 L826,${bottom}Z`,
    trunkL: "M508,490 C514,446 520,410 524,368 L556,368 C560,410 566,446 580,486Z",
    trunkR: "M868,486 C880,446 886,410 890,368 L922,368 C926,410 932,446 940,490Z",
    canopyL: [[486, 336, 52], [538, 312, 46], [562, 352, 40], [446, 366, 36]] as [number, number, number][],
    canopyR: [[912, 330, 54], [866, 310, 44], [958, 358, 42], [884, 354, 38]] as [number, number, number][],
    river: `M-60,${bottom} L-60,560 C200,552 400,566 640,558 S1040,552 1260,562 L1260,${bottom}Z`,
    bed: `M-60,${bottom} L-60,598 C260,590 560,606 840,596 S1100,590 1260,600 L1260,${bottom}Z`,
  };
}
