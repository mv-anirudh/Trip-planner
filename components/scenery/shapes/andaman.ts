/** The flat bands across the lower half of a setting sun: slices of the circle that thicken toward the horizon. */
export function sunBands(cx: number, cy: number, r: number) {
  const half = (y: number) => Math.sqrt(Math.max(0, r * r - (y - cy) * (y - cy)));
  const f = (a: number, b: number) => `${a.toFixed(1)},${b.toFixed(1)}`;
  return [0.06, 0.3, 0.52, 0.72].map((at, i) => {
    const y0 = cy + at * r, y1 = y0 + r * (0.05 + i * 0.022);
    return `M${f(cx - half(y0), y0)}H${(cx + half(y0)).toFixed(1)}L${f(cx + half(y1), y1)}H${(cx - half(y1)).toFixed(1)}Z`;
  });
}

/**
 * Thailand at sunset: limestone karsts standing out of the Andaman sea, the far shore Wat Arun
 * stands on, and the water in front. Shared by the hero, the trip list and the link preview.
 */
export function andamanShapes(bottom = 900) {
  return {
    // Krabi's karsts: sheer sides, rounded jungle tops
    karstFar: `M716,452 C730,424 736,388 756,380 C772,374 782,396 792,452Z M800,452 C826,420 834,300 872,270 C888,256 896,236 908,250 C924,290 934,300 946,346 C958,392 968,420 984,452Z`,
    karstNear: `M900,456 C924,404 928,352 952,320 C968,300 978,238 996,226 C1012,236 1022,296 1036,330 C1052,372 1050,300 1080,290 C1104,296 1112,380 1134,404 C1150,424 1170,444 1196,456Z`,
    shore: `M-60,${bottom} L-60,436 C40,418 100,446 190,440 H520 C545,444 560,450 574,456 V${bottom}Z`,
    sea: `M-60,${bottom} L-60,450 H1260 V${bottom}Z`,
    // the sun's light broken up on the water
    reflection: "M560 466 H730 M584 482 H704 M606 500 H686 M624 520 H668",
    ripples: "M110 486 h70 M300 508 h110 M820 484 h90 M940 530 h120 M180 556 h80 M700 566 h70",
    swell: `M-60,${bottom} L-60,560 C110,540 250,578 430,562 S760,540 940,566 S1160,556 1260,548 L1260,${bottom}Z`,
  };
}
