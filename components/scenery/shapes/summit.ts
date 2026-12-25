import { forestRidge, snowRange } from "../shapes";

/**
 * Kedarkantha before dawn: the summit pyramid over a far snow range, the trail zigzagging up it from camp,
 * deodars either side and the snowfield the tents stand on. Shared by the hero and the link preview.
 */
export function summitShapes(bottom = 900) {
  return {
    far: snowRange({ y: 450, amp: 160, seed: 251, n: 6, cap: 0.42, bottom }),
    peak: `M250,${bottom} L250,560 L420,404 L468,372 L600,215 L706,330 L748,356 L950,560 L950,${bottom}Z`,
    shade: "M600,215 L706,330 L748,356 L950,560 L760,560 L668,396 L690,372Z",
    cap: "M600,215 L654,274 L632,268 L618,290 L598,266 L574,284 L566,255Z",
    trail: "M522,556 L668,494 L536,444 L652,386 L556,336 L630,292 L586,252 L600,222",
    left: forestRidge({ y: 536, amp: 22, seed: 257, trees: 9, hMin: 62, hMax: 112, x0: -60, x1: 400, bottom }),
    right: forestRidge({ y: 532, amp: 22, seed: 263, trees: 9, hMin: 62, hMax: 112, x0: 810, x1: 1260, bottom }),
    ground: `M-60,${bottom} L-60,556 C160,536 340,572 600,556 S1040,536 1260,552 L1260,${bottom}Z`,
  };
}
