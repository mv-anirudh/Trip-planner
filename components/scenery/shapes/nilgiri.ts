import { forestRidge, ridgePath, roundedRoad } from "../shapes";

/**
 * The Coonoor ghat: the road's corners, from the bottom right up to the top of the hill. The cars follow it
 * (the keyframes in globals.css are cut from these points) and `nilgiriShapes().road` draws it.
 */
export const GHAT: [number, number][] = [
  [1260, 604], [620, 568], [1150, 524], [690, 484], [1130, 442], [790, 400], [1110, 360], [930, 334],
];

/** A point `f` (0–1) of the way up the ghat, and which way a car there faces (1 = right). */
export function ghatAt(f: number): { x: number; y: number; dir: 1 | -1 } {
  const segs = GHAT.slice(1).map((p, i) => Math.hypot(p[0] - GHAT[i][0], p[1] - GHAT[i][1]));
  let at = f * segs.reduce((a, b) => a + b, 0);
  for (let i = 0; i < segs.length; i++) {
    if (at <= segs[i] || i === segs.length - 1) {
      const u = Math.min(at / segs[i], 1), [ax, ay] = GHAT[i], [bx, by] = GHAT[i + 1];
      return { x: ax + (bx - ax) * u, y: ay + (by - ay) * u, dir: bx > ax ? 1 : -1 };
    }
    at -= segs[i];
  }
  return { x: GHAT[0][0], y: GHAT[0][1], dir: 1 };
}

/**
 * The Nilgiris: misty blue-green ranges, the hill the Coonoor ghat winds up, pines along its foot
 * and Emerald Lake in front with tea terraces on the bank. Shared by the hero, the trip list and the link preview.
 */
export function nilgiriShapes(bottom = 900) {
  const pines = forestRidge({ y: 520, amp: 16, seed: 227, trees: 11, hMin: 56, hMax: 92, x0: -60, x1: 640, bottom });
  return {
    far: ridgePath({ y: 350, amp: 70, seed: 211, bumps: 3, bottom }),
    mid: ridgePath({ y: 420, amp: 54, seed: 217, bumps: 4, bottom }),
    hill: `M500,${bottom} L500,508 C620,486 740,424 860,342 C960,276 1100,250 1260,240 L1260,${bottom}Z`,
    terraces: [
      "M560,520 C690,490 790,436 900,362 C990,300 1110,276 1260,268",
      "M600,560 C730,520 830,468 940,392 C1020,336 1130,314 1260,306",
    ],
    road: roundedRoad(GHAT, 16),
    pines,
    lake: `M-60,${bottom} L-60,540 C100,524 330,524 470,534 C540,540 560,570 540,${bottom}Z`,
    glint: "M60 566 h70 M190 552 h110 M330 580 h90 M110 598 h120 M400 556 h60",
    bank: `M540,${bottom} L540,588 C700,580 860,600 1260,586 L1260,${bottom}Z`,
    left: `M-60,${bottom} L-60,592 C20,582 90,596 130,${bottom}Z`,
  };
}
