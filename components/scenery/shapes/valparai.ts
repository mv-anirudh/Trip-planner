import { ridgePath, rnd, roundedRoad } from "../shapes";

/**
 * Valparai by bike: the Anamalai ranges, a tea hill with the hairpin road zigzagging up it, the rainforest cliff
 * Athirappilly Falls comes over in three broad curtains, the river below and the road in front.
 * Shared by the hero and the link preview.
 */
export function valparaiShapes(bottom = 900) {
  const falls = [[508, 78], [596, 104], [706, 62]] as const;
  const trees = Array.from({ length: 19 }, (_, i) => {
    const x = 372 + i * 27, inFall = falls.some(([fx, w]) => x > fx - 6 && x < fx + w + 6);
    return { x, y: (inFall ? 352 : 366) - rnd(711, i) * 12, r: (inFall ? 17 : 24) + rnd(713, i) * 12 };
  });
  return {
    far: ridgePath({ y: 330, amp: 74, seed: 703, bumps: 3, bottom }),
    mid: ridgePath({ y: 392, amp: 50, seed: 709, bumps: 4, bottom }),
    hill: `M430,${bottom} L430,400 C520,372 560,300 640,236 C700,190 770,186 830,226 C910,280 1010,330 1260,352 L1260,${bottom}Z`,
    terraces: [
      "M560,356 C620,310 650,262 700,232 C760,204 800,226 850,262 C910,300 980,336 1100,356",
      "M600,372 C650,332 690,290 740,272 C790,262 830,292 880,322 C920,344 960,360 1010,370",
    ],
    /** bottom right to the top of the hill */
    road: roundedRoad([[1320, 384], [604, 350], [862, 314], [650, 288], [806, 258], [694, 236], [742, 212]], 11),
    cliff: `M330,${bottom} L350,392 C400,356 470,362 520,366 H760 C810,356 860,364 900,400 L930,${bottom}Z`,
    cliffShade: `M780,362 C826,358 868,368 900,400 L930,${bottom} L800,${bottom} L790,470Z`,
    cracks: "M400,400 L412,470 L400,540 M476,392 L486,470 L474,540 M842,392 L834,460 L846,540",
    /** the three curtains, each widening a little as it drops */
    falls: falls.map(([x, w]) => `M${x},366 Q${x + w / 2},360 ${x + w},366 L${x + w + 9},536 H${x - 9}Z`),
    fallLines: falls.flatMap(([x, w], f) =>
      Array.from({ length: Math.round(w / 21) }, (_, i, a = Math.round(w / 21)) => {
        const at = x + ((i + 0.5) * w) / a;
        return { d: `M${at.toFixed(1)},372 L${(at + (at - x - w / 2) * 0.12).toFixed(1)},530`, delay: -((i * 0.37 + f * 0.23) % 0.9) };
      }),
    ),
    trees,
    pool: `M-60,${bottom} L-60,540 C160,528 330,534 470,530 S820,526 960,534 S1160,540 1260,532 L1260,${bottom}Z`,
    rocks: "M430,548 q14,-24 40,-20 q22,4 26,20Z M812,546 q10,-20 32,-18 q24,2 28,18Z M668,552 q10,-14 26,-12 q14,2 18,12Z",
    verge: `M-60,${bottom} L-60,566 C200,554 420,570 640,562 S1040,556 1260,566 L1260,${bottom}Z`,
    road2: `M-60,${bottom} L-60,580 C200,574 420,580 640,577 S1040,574 1260,580 L1260,${bottom}Z`,
    dashes: "M-60,592 C200,586 420,592 640,589 S1040,586 1260,592",
  };
}
