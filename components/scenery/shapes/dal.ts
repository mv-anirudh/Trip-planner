import { ridgePath, rnd, snowRange } from "../shapes";

/** The Gulmarg gondola line, up the snow slope: start and end of the up cable; the down cable runs just below it. */
export const DAL_CABLE = { x0: 560, y0: 450, x1: 980, y1: 262 };

/**
 * Kashmir in winter: the Pir Panjal range, the snow slope that carries the Gulmarg gondola,
 * low hills round Dal Lake and the lake itself. Shared by the hero, the trip list and the link preview.
 */
export function dalShapes(bottom = 900) {
  const far = snowRange({ y: 360, amp: 190, seed: 151, n: 6, cap: 0.55, bottom });
  const { x0, y0, x1, y1 } = DAL_CABLE;
  const cableY = (x: number) => y0 + ((x - x0) * (y1 - y0)) / (x1 - x0);
  const groundY = (x: number) => 500 - (x - 480) * 0.385;
  // deodars dotted over the slope, thinning towards the top
  const pines = Array.from({ length: 16 }, (_, i) => {
    const x = 500 + i * 46 + rnd(157, i) * 24;
    const y = groundY(x) + 8 + rnd(163, i) * 30;
    const h = 30 + rnd(167, i) * 22 - i * 0.8;
    return `M${(x - h * 0.32).toFixed(1)},${y.toFixed(1)}L${x.toFixed(1)},${(y - h).toFixed(1)}L${(x + h * 0.32).toFixed(1)},${y.toFixed(1)}Z`;
  });
  const pylon = (x: number) => {
    const top = cableY(x) - 4, base = groundY(x) + 2;
    return `M${x - 3},${base}L${x - 1.5},${top}H${x + 1.5}L${x + 3},${base}Z M${x - 9},${top}H${x + 9}V${top + 3}H${x - 9}Z`;
  };
  return {
    far,
    slope: `M440,${bottom} L440,504 C560,486 680,452 800,404 C960,340 1120,262 1260,212 L1260,${bottom}Z`,
    slopeShade: `M440,${bottom} L440,520 C620,500 760,470 900,410 C1040,350 1160,300 1260,268 L1260,${bottom}Z`,
    pines,
    pylons: [690, 850].map(pylon),
    stations: [
      `M${x0 - 26},${groundY(x0) + 6}V${y0 + 2}H${x0 + 14}V${groundY(x0) + 6}Z`,
      `M${x1 - 10},${groundY(x1) + 4}V${y1 - 4}H${x1 + 30}V${groundY(x1) + 4}Z`,
    ],
    hills: ridgePath({ y: 494, amp: 18, seed: 173, bumps: 3, bottom }),
    lake: `M-60,${bottom} L-60,508 C300,502 900,500 1260,508 L1260,${bottom}Z`,
    bank: `M-60,${bottom} L-60,556 C70,546 180,566 262,${bottom}Z`,
  };
}
