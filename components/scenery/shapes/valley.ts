import { deodar, rnd, slope, snowRange } from "../shapes";

/**
 * The Parvati valley: a far snow range, two forested slopes meeting at a river that
 * widens toward you, and the near banks. Shared by the hero, the trip list and the link preview.
 */
export function valleyShapes(bottom = 900) {
  const far = snowRange({ y: 330, amp: 190, seed: 71, n: 5, cap: 0.5, bottom });
  const l = slope(-60, 330, 600, 470, 1.3, 14, bottom);
  const r = slope(1260, 300, 640, 470, 2.1, 12, bottom);
  const trees = (pts: [number, number][], seed: number, every: number) =>
    pts.filter((_, i) => i % every === 1 && i < pts.length - 3).map(([x, y], i) => deodar(x, y + 10, 46 + rnd(seed, i) * 30));
  return {
    far,
    left: { d: l.d, trees: trees(l.pts, 3, 2) },
    right: { d: r.d, trees: trees(r.pts, 5, 3) },
    river: `M600 470 C590 500 520 515 470 540 C400 572 330 586 260 ${bottom} L1000 ${bottom} C900 586 760 560 700 530 C660 510 640 490 640 470Z`,
    glint: "M560 520 C540 535 500 548 470 566 M720 548 C760 566 800 580 840 592",
    bankL: `M-60 ${bottom} L-60 500 C80 505 220 540 330 600 L330 ${bottom}Z`,
    bankR: `M1260 ${bottom} L1260 520 C1120 530 1000 570 940 600 L940 ${bottom}Z`,
    snowL: "M-60 500 C80 505 220 540 330 600 L300 600 C210 552 90 520 -60 516Z",
  };
}
