import { forestRidge, ridgePath, rnd, snowRange } from "../shapes";

const f = (n: number) => n.toFixed(1);

/** One whitewashed block: walls leaning in, a maroon band under the eaves, a yellow roof and lit windows. (x, y) is the middle of its foot. */
function house(x: number, y: number, w: number, h: number, seed: number) {
  const top = w * 0.46, rise = Math.min(13, h * 0.2), over = 6;
  const wall = `M${f(x - w / 2)},${f(y + 16)} L${f(x - w / 2)},${f(y)} L${f(x - top)},${f(y - h)} H${f(x + top)} L${f(x + w / 2)},${f(y)} V${f(y + 16)}Z`;
  const shade = `M${f(x + w * 0.2)},${f(y - h)} H${f(x + top)} L${f(x + w / 2)},${f(y)} V${f(y + 16)} H${f(x + w * 0.24)}Z`;
  const band = `M${f(x - top)},${f(y - h)} H${f(x + top)} V${f(y - h + 9)} H${f(x - top)}Z`;
  const roof = `M${f(x - top - over)},${f(y - h + 1)} L${f(x - top + 5)},${f(y - h - rise)} H${f(x + top - 5)} L${f(x + top + over)},${f(y - h + 1)}Z`;
  const snow = `M${f(x - top + 1)},${f(y - h - rise * 0.66)} L${f(x - top + 5)},${f(y - h - rise - 3)} H${f(x + top - 5)} L${f(x + top - 1)},${f(y - h - rise * 0.66)} Q${f(x + w * 0.2)},${f(y - h - rise * 0.3)} ${f(x)},${f(y - h - rise * 0.62)} T${f(x - top + 1)},${f(y - h - rise * 0.66)}Z`;
  let lit = "", dark = "";
  const cols = Math.max(2, Math.round(w / 21)), rows = Math.max(1, Math.floor((h - 14) / 21));
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) {
      const wx = x - w * 0.42 + ((c + 0.5) * w * 0.84) / cols, wy = y - h + 16 + r * 21;
      const d = `M${f(wx - 3.5)},${f(wy)} h7 l1,10 h-9Z`;
      if (rnd(seed, r * 7 + c) > 0.38) lit += d;
      else dark += d;
    }
  return { wall, shade, band, roof, snow, lit, dark };
}

/** Tawang Monastery stepping down its ridge, the middle of the ridge top at (0, 0): the big prayer hall behind, monks' houses in front. Rows run back to front. */
export function monasteryShapes() {
  const rows: [number, number, number, number][][] = [
    [[-122, -46, 70, 54], [112, -44, 78, 58], [-4, -42, 132, 112]],
    [[-190, -16, 62, 42], [-94, -12, 74, 48], [78, -12, 78, 46], [176, -14, 66, 42]],
    [[-236, 16, 56, 34], [-158, 20, 66, 40], [-60, 22, 80, 44], [32, 24, 72, 40], [124, 20, 70, 42], [214, 16, 60, 34]],
  ];
  const join = (hs: ReturnType<typeof house>[], k: keyof ReturnType<typeof house>) => hs.map((h) => h[k]).join(" ");
  return rows.map((row, i) => {
    const hs = row.map(([x, y, w, h], j) => house(x, y, w, h, 7 + i * 13 + j));
    return { walls: join(hs, "wall"), shade: join(hs, "shade"), bands: join(hs, "band"), roofs: join(hs, "roof"), snow: join(hs, "snow"), lit: join(hs, "lit"), dark: join(hs, "dark") };
  });
}

/**
 * Tawang on a winter evening: two snow ranges, the monastery on its white ridge, pines, and the road from Sela
 * in front. Shared by the hero, the card and the link preview.
 */
export function tawangShapes(bottom = 900) {
  return {
    far: snowRange({ y: 390, amp: 236, seed: 907, n: 5, cap: 0.58, bottom }),
    mid: snowRange({ y: 446, amp: 150, seed: 919, n: 7, cap: 0.42, bottom }),
    /** the monastery's ridge; its flat top runs from about x 380 to 830 at y 372 */
    ridge: `M-60,${bottom} L-60,500 C120,486 220,430 340,394 C400,376 480,370 600,370 S800,374 866,392 C980,424 1090,474 1260,486 L1260,${bottom}Z`,
    /** blue evening shadow on the ridge's far side */
    ridgeShade: `M640,372 C740,370 820,378 866,392 C980,424 1090,474 1260,486 L1260,${bottom} L820,${bottom} C860,520 760,440 640,372Z`,
    /** steps up to the gate */
    path: "M470,520 C560,506 660,494 640,470 C622,450 560,446 580,424 C590,412 604,408 602,396",
    left: forestRidge({ y: 516, amp: 14, seed: 929, trees: 9, hMin: 58, hMax: 112, x0: -60, x1: 360, bottom: 540 }),
    right: forestRidge({ y: 516, amp: 14, seed: 937, trees: 9, hMin: 58, hMax: 112, x0: 840, x1: 1260, bottom: 540 }),
    field: ridgePath({ y: 522, amp: 8, seed: 941, bumps: 3, bottom }),
    road: `M-60,${bottom} L-60,548 C200,540 420,556 640,550 S1040,544 1260,550 L1260,582 C1040,576 860,588 640,583 S200,576 -60,582Z`,
    bank: `M-60,${bottom} L-60,580 C200,572 420,586 640,581 S1040,574 1260,580 L1260,${bottom}Z`,
  };
}
