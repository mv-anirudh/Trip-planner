import { ridgePath, snowRange } from "../shapes";

/**
 * Nepal: the Annapurna range with Machhapuchhre's two-pronged "fishtail" in front of it,
 * green foothills and Phewa Lake with a near bank. Shared by the hero, the trip list and the link preview.
 */
export function himalShapes(bottom = 900) {
  const far = snowRange({ y: 372, amp: 120, seed: 83, n: 7, cap: 0.5, bottom });
  return {
    far,
    fish: `M400,${bottom} L400,440 L560,310 L690,200 L738,262 L790,188 L900,310 L1060,440 L1060,${bottom}Z`,
    fishCaps: [
      "M690,200 L738,262 L716,254 L700,276 L676,252 L617,262Z",
      "M790,188 L857,262 L832,254 L814,278 L792,252 L770,262 L738,262Z",
    ],
    hills: ridgePath({ y: 462, amp: 30, seed: 85, bumps: 3, bottom }),
    lake: `M-60,${bottom} L-60,498 C200,488 500,484 800,488 C1000,490 1140,494 1260,498 L1260,${bottom}Z`,
    glint: "M470 520 h70 M610 540 h110 M860 516 h90 M1010 552 h80",
    bank: `M-60,${bottom} L-60,536 C70,524 220,548 330,${bottom}Z`,
  };
}
