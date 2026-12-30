const n = (v: number) => v.toFixed(1);

/** Half the road's width at height y: a hair at the far end, wide at the reader's feet. */
const half = (y: number) => 9 + ((y - 452) / 448) * 190;

/** One yellow centre dash, narrowing with distance. */
const dash = (y0: number, y1: number) => {
  const a = half(y0) * 0.075, b = half(y1) * 0.075;
  return `M${n(600 - a)},${y0} H${n(600 + a)} L${n(600 + b)},${y1} H${n(600 - b)}Z`;
};

/** The ruined church, the middle of its foot at (0, 0): a roofless gable with a broken side wall running back from it. */
export const churchShapes = {
  side: "M8,0 V-46 L22,-52 L30,-43 L40,-47 L50,-36 L58,-38 L66,-24 L74,-22 V0Z",
  front: "M-46,0 V-44 L-40,-52 L-33,-50 L-10,-84 L-4,-81 L4,-88 L22,-58 L24,-46 V0Z",
  frontShade: "M12,0 V-75 L22,-58 L24,-46 V0Z",
  openings: "M-22,0 V-27 A11,11 0 0 1 0,-27 V0Z M-17,-52 a6,7 0 0 1 12,0 v9 h-12Z M34,-10 v-13 a5,6 0 0 1 10,0 v13Z M54,-9 v-9 a4,5 0 0 1 8,0 v9Z",
  rubble: "M-62,2 l5,-9 l9,-2 l6,11Z M70,2 l6,-8 l10,2 l4,6Z M28,3 l4,-6 l8,1 l3,5Z",
};

/** The pillar where the road stops, its foot at (0, 0): steps, a square shaft and the lions on top. */
export const pillarShapes = {
  steps: "M-19,0 V-4 H-14 V-8 H14 V-4 H19 V0Z",
  shaft: "M-6,-8 L-4.5,-52 H4.5 L6,-8Z",
  shade: "M1.5,-8 V-52 H4.5 L6,-8Z",
  capital: "M-8,-52 V-56 H8 V-52Z M-6,-56 Q-9,-68 -3,-71 Q0,-74 3,-71 Q9,-68 6,-56Z",
};

/**
 * Dhanushkodi on a hazy afternoon: the Pamban rail bridge along the horizon, then a spit of sand running out
 * between two seas with one road down the middle, which stops at a pillar. Shared by the hero, the card and the link preview.
 */
export function dhanushkodiShapes(bottom = 900) {
  // the bridge runs on well past the frame, so moving it sideways never shows an end
  const piers = Array.from({ length: 73 }, (_, i) => -740 + i * 36).filter((x) => x < 486 || x > 548);
  /** the spit's outline, pushed `o` out into the water */
  const spit = (o: number) =>
    `M${534 - o},${n(454 - o * 0.1)} C${486 - o * 1.2},${n(496 - o * 0.14)} 330,${n(556 - o * 0.5)} -900,${n(664 - o * 0.6)} V${bottom} H2100 V${n(664 - o * 0.6)} C870,${n(556 - o * 0.5)} ${714 + o * 1.2},${n(496 - o * 0.14)} ${666 + o},${n(454 - o * 0.1)} Q600,${n(434 - o * 0.2)} ${534 - o},${n(454 - o * 0.1)}Z`;
  return {
    sea: `M-900,404 H2100 V${bottom} H-900Z`,
    seaNear: `M-900,440 C-500,432 -100,446 260,438 S900,434 1240,440 S1800,434 2100,440 V${bottom} H-900Z`,
    piers: piers.map((x) => `M${x},374 h7 l2,34 h-11Z`).join(" "),
    deck: "M-900,366 H2100 V375 H-900Z",
    /** the lift span: two towers, the beam between them and the girder that goes up for ships */
    towers: "M484,410 V308 H494 V410Z M546,410 V308 H556 V410Z M480,302 H560 V310 H480Z",
    girder: "M494,366 V346 H546 V366 M494,366 L507,346 L520,366 L533,346 L546,366",
    ripples: "M60 422 h70 M250 430 h50 M392 420 h44 M700 424 h60 M860 430 h80 M1030 420 h50 M300 474 h60 M150 498 h80 M840 476 h70 M1010 494 h90 M390 462 h36 M760 456 h40",
    shallows: spit(46),
    foam: spit(9),
    sand: spit(0),
    road: `M${n(600 - half(452))},452 H${n(600 + half(452))} L${n(600 + half(bottom))},${bottom} H${n(600 - half(bottom))}Z`,
    dashes: [[462, 468], [476, 485], [496, 509], [524, 543], [564, 592], [622, 662], [704, 762], [822, 900]].filter(([a]) => a < bottom).map(([a, b]) => dash(a, Math.min(b, bottom))).join(" "),
    /** the turning circle at the very end */
    circle: "M554,452 a46,8 0 1,0 92,0 a46,8 0 1,0 -92,0Z",
  };
}
