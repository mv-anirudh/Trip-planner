import { forestRidge, snowRange } from "../shapes";

/**
 * Pahalgam under snow: two ranges, the pine slopes of Betaab Valley, the snowfield with its road and the Lidder
 * winding toward you between white banks. Shared by the hero, the trip list and the link preview.
 */
export function pahalgamShapes(bottom = 900) {
  return {
    far: snowRange({ y: 372, amp: 210, seed: 503, n: 5, cap: 0.6, bottom }),
    mid: snowRange({ y: 440, amp: 150, seed: 521, n: 6, cap: 0.46, bottom }),
    back: forestRidge({ y: 470, amp: 24, seed: 541, trees: 30, hMin: 34, hMax: 62, bottom }),
    left: forestRidge({ y: 500, amp: 18, seed: 547, trees: 8, hMin: 80, hMax: 142, x0: -60, x1: 380, bottom: 516 }),
    right: forestRidge({ y: 500, amp: 18, seed: 557, trees: 8, hMin: 80, hMax: 142, x0: 860, x1: 1260, bottom: 516 }),
    snow: `M-60,${bottom} L-60,498 C160,480 380,506 600,494 S1040,480 1260,496 L1260,${bottom}Z`,
    road: "M-60,522 C200,510 420,530 640,520 S1040,508 1260,520",
    river: `M660,532 C700,546 600,556 560,570 C500,590 520,600 430,${bottom} L800,${bottom} C720,600 640,592 690,578 C760,558 730,544 690,532Z`,
    currents: ["M668,535 C700,546 610,558 580,572 C540,590 540,606 500,640", "M680,536 C730,550 660,564 640,578 C600,598 660,610 680,640"],
    bank: `M-60,${bottom} L-60,570 C120,554 300,566 430,590 L470,${bottom}Z M1260,${bottom} L1260,562 C1080,552 900,566 760,592 L740,${bottom}Z`,
  };
}
