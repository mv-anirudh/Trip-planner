/** Deterministic shape builders, ported from the reels' flat kit so the site matches the videos. */

export const rnd = (seed: number, k: number) => Math.abs(Math.sin(seed * 12.9898 + k * 78.233) * 43758.5453) % 1;

/** Smooth ridge silhouette across [x0, x1], filled down to `bottom`. */
export function ridgePath({ y, amp, seed, x0 = -60, x1 = 1260, bumps = 4, bottom = 900 }: { y: number; amp: number; seed: number; x0?: number; x1?: number; bumps?: number; bottom?: number }) {
  const n = 28;
  const pts: [number, number][] = [];
  for (let i = 0; i <= n; i++) {
    const u = i / n;
    const h = 0.55 * Math.sin(u * bumps * Math.PI + seed) + 0.3 * Math.sin(u * bumps * 2.3 * Math.PI + seed * 2) + 0.15 * Math.sin(u * bumps * 5 * Math.PI + seed * 3);
    pts.push([x0 + (x1 - x0) * u, y - amp * h]);
  }
  let d = `M${pts[0][0]},${bottom}L${pts[0][0]},${pts[0][1].toFixed(1)}`;
  for (let i = 1; i < pts.length; i++) {
    const [px, py] = pts[i - 1], [x, yy] = pts[i];
    d += `Q${px.toFixed(1)},${py.toFixed(1)} ${((px + x) / 2).toFixed(1)},${((py + yy) / 2).toFixed(1)}`;
  }
  return d + `L${pts[n][0]},${bottom}Z`;
}

/** Rows of rounded tea bushes, alternating light and dark. */
export function teaRows({ y, rows, seed, gap = 34, x0 = -60, x1 = 1260 }: { y: number; rows: number; seed: number; gap?: number; x0?: number; x1?: number }) {
  return Array.from({ length: rows }, (_, r) => {
    const yy = y + r * gap;
    let d = `M${x0} ${yy}`;
    for (let x = x0; x <= x1; x += 46) d += `q23 ${(-16 - rnd(seed, r * 40 + x) * 8).toFixed(1)} 46 0`;
    return { d: d + `L${x1 + 46} ${yy + gap + 2}L${x0} ${yy + gap + 2}Z`, dark: r % 2 === 0 };
  });
}

/** Snow-capped range: rock body plus white caps. */
export function snowRange({ y, amp, seed, n = 6, cap = 0.38, x0 = -60, x1 = 1260, bottom = 900 }: { y: number; amp: number; seed: number; n?: number; cap?: number; x0?: number; x1?: number; bottom?: number }) {
  const span = x1 - x0;
  const peaks = Array.from({ length: n + 1 }, (_, i) => {
    const x = x0 + (i * span) / n + (rnd(seed, i) - 0.5) * (span / n) * 0.5;
    const h = amp * (0.55 + rnd(seed, i + 5) * 0.45);
    return [x, y - h] as [number, number];
  });
  let d = `M${x0} ${bottom}L${x0} ${y}`;
  const caps: string[] = [];
  peaks.forEach(([px, py], i) => {
    const prevX = i === 0 ? x0 : (peaks[i - 1][0] + px) / 2;
    const nextX = i === peaks.length - 1 ? x1 : (peaks[i + 1][0] + px) / 2;
    const valley = y - amp * 0.12 * rnd(seed, i + 11);
    d += `L${prevX.toFixed(1)},${valley.toFixed(1)}L${px.toFixed(1)},${py.toFixed(1)}`;
    if (i === peaks.length - 1) d += `L${nextX.toFixed(1)},${valley.toFixed(1)}`;
    const ch = (y - py) * cap;
    const lw = (px - prevX) * (ch / (valley - py + 1e-3));
    const rw = (nextX - px) * (ch / (valley - py + 1e-3));
    const f = (a: number, b: number) => `${a.toFixed(1)},${b.toFixed(1)}`;
    caps.push(`M${f(px, py)}L${f(px + rw, py + ch)}L${f(px + rw * 0.45, py + ch * 0.8)}L${f(px + rw * 0.1, py + ch * 1.05)}L${f(px - lw * 0.35, py + ch * 0.82)}L${f(px - lw, py + ch)}Z`);
  });
  return { d: d + `L${x1} ${bottom}Z`, caps };
}

/** A flat cloud puff centred at (x, y). */
export const cloudPath = (x: number, y: number, s = 1) =>
  `M${x - 90 * s},${y + 22 * s}a${22 * s},${22 * s} 0 0 1 0-${44 * s}h${30 * s}a${36 * s},${36 * s} 0 0 1 ${64 * s}-${12 * s}a${42 * s},${42 * s} 0 0 1 ${78 * s} ${12 * s}h${8 * s}a${22 * s},${22 * s} 0 0 1 0 ${44 * s}z`;

/** A deodar: three drooping tiers on a short trunk, base at (x, y). `caps` are snow on each tier's tip. */
export function deodar(x: number, y: number, h: number) {
  const f = (a: number, b: number) => `${a.toFixed(1)},${b.toFixed(1)}`;
  let d = `M${f(x - h * 0.035, y)}L${f(x - h * 0.035, y - h * 0.14)}L${f(x + h * 0.035, y - h * 0.14)}L${f(x + h * 0.035, y)}Z`;
  const caps: string[] = [];
  for (let t = 0; t < 3; t++) {
    const tip = y - h + t * h * 0.25;
    const base = tip + h * 0.44;
    const hw = h * (0.13 + t * 0.075);
    // the tier's lower edge sags in the middle and lifts at the tips, like a deodar's branches
    d += `M${f(x, tip)}L${f(x + hw, base)}Q${f(x + hw * 0.4, base - h * 0.07)} ${f(x, base - h * 0.02)}Q${f(x - hw * 0.4, base - h * 0.07)} ${f(x - hw, base)}Z`;
    const ch = h * 0.12;
    caps.push(`M${f(x, tip)}L${f(x + hw * (ch / (h * 0.44)), tip + ch)}L${f(x, tip + ch * 0.75)}L${f(x - hw * (ch / (h * 0.44)), tip + ch)}Z`);
  }
  return { d, caps };
}

/** A ridge with a deodar forest standing on it. Trees share the ridge's fill so they read as one silhouette. */
export function forestRidge({ y, amp, seed, trees = 16, hMin = 70, hMax = 130, x0 = -60, x1 = 1260, bottom = 900 }: { y: number; amp: number; seed: number; trees?: number; hMin?: number; hMax?: number; x0?: number; x1?: number; bottom?: number }) {
  const ridge = ridgePath({ y, amp, seed, bumps: 3, x0, x1, bottom });
  const span = x1 - x0;
  const list = Array.from({ length: trees }, (_, i) => {
    const x = x0 + ((i + 0.5) * span) / trees + (rnd(seed, i) - 0.5) * (span / trees) * 0.8;
    const u = (x - x0) / span;
    const top = y - amp * (0.55 * Math.sin(u * 3 * Math.PI + seed) + 0.3 * Math.sin(u * 6.9 * Math.PI + seed * 2) + 0.15 * Math.sin(u * 15 * Math.PI + seed * 3));
    return deodar(x, top + 14, hMin + rnd(seed, i + 40) * (hMax - hMin));
  });
  return { ridge, trees: list };
}

/** A smooth slope from (x0, y0) down to (x1, y1), rippled, filled down to `bottom`. */
function slope(x0: number, y0: number, x1: number, y1: number, seed: number, amp: number, bottom: number) {
  const n = 18;
  const pts: [number, number][] = [];
  for (let i = 0; i <= n; i++) {
    const u = i / n;
    // ease the fall so the slope steepens toward the river, like a gorge
    const e = u * u * (3 - 2 * u);
    pts.push([x0 + (x1 - x0) * u, y0 + (y1 - y0) * e - amp * Math.sin(u * 4 * Math.PI + seed) * Math.sin(u * Math.PI)]);
  }
  const f = (a: number, b: number) => `${a.toFixed(1)},${b.toFixed(1)}`;
  let d = `M${f(x0, bottom)}L${f(pts[0][0], pts[0][1])}`;
  for (let i = 1; i < pts.length; i++) {
    const [px, py] = pts[i - 1], [x, y] = pts[i];
    d += `Q${f(px, py)} ${f((px + x) / 2, (py + y) / 2)}`;
  }
  return { d: d + `L${f(x1, y1)}L${f(x1, bottom)}Z`, pts };
}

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

/** A polyline through `pts` with its corners rounded off by `r`, like a hairpin bend. */
function roundedRoad(pts: [number, number][], r: number) {
  const f = (a: number, b: number) => `${a.toFixed(1)},${b.toFixed(1)}`;
  let d = `M${f(pts[0][0], pts[0][1])}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const [px, py] = pts[i - 1], [x, y] = pts[i], [nx, ny] = pts[i + 1];
    const a = Math.hypot(x - px, y - py), b = Math.hypot(nx - x, ny - y);
    d += `L${f(x - ((x - px) / a) * r, y - ((y - py) / a) * r)}Q${f(x, y)} ${f(x + ((nx - x) / b) * r, y + ((ny - y) / b) * r)}`;
  }
  return d + `L${f(pts[pts.length - 1][0], pts[pts.length - 1][1])}`;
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

/** A row of square crenellations along y, from x0 to x1: the teeth on top of a fort wall. */
function crenels(x0: number, x1: number, y: number, w = 7, h = 6) {
  let d = "";
  for (let x = x0; x + w <= x1 + 0.1; x += w * 2) d += `M${x},${y}h${w}v${-h}h${-w}Z`;
  return d;
}

/**
 * Jaisalmer Fort in outline, its base centre at (0, 0): the hill, the long wall with its round bastions, the
 * palace stepping up behind and the chhatri domes. Shared by the hero, the trip list and the link preview.
 */
export function fortShapes() {
  const xs = [-196, -130, -65, 0, 65, 130, 196];
  const top = (i: number) => -132 - (i % 2) * 12;
  return {
    hill: "M-310,0 C-270,-24 -214,-38 -170,-42 H170 C214,-38 270,-24 310,0Z",
    wall: `M-196,-38 V-118 H196 V-38Z ${crenels(-196, 196, -118, 8, 6)}`,
    towers: xs.map((x, i) => `M${x - 18},-38 V${top(i)} H${x + 18} V-38Z ${crenels(x - 18, x + 18, top(i), 6, 6)}`).join(" "),
    towerShade: xs.map((x, i) => `M${x + 2},-38 V${top(i)} H${x + 18} V-38Z`).join(" "),
    palace: `M-112,-118 V-178 H112 V-118Z M-72,-178 V-218 H72 V-178Z M-28,-218 V-266 H28 V-218Z ${crenels(-72, 72, -218, 8, 6)} ${crenels(-28, 28, -266, 7, 6)}`,
    palaceShade: "M54,-118 V-178 H112 V-118Z M30,-178 V-218 H72 V-178Z M4,-218 V-266 H28 V-218Z",
    domes: [-92, 92].map((x) => `M${x - 15},-178 V-192 Q${x},-222 ${x + 15},-192 V-178Z`).join(" ") + " M-28,-266 Q0,-306 28,-266Z",
    /** rows of window lights: path, in the order they come on */
    lamps: ["M-182,-84 H182", "M-98,-146 H98", "M-56,-200 H56", "M0,-240 H0.1"],
    /** the same lights as small squares, for renderers that ignore dashed strokes (the link preview) */
    lampDots: [[-182, 182, -84], [-98, 98, -146], [-56, 56, -200], [0, 0, -240]]
      .map(([a, b, y]) => Array.from({ length: Math.floor((b - a) / 17) + 1 }, (_, i) => `M${a + i * 17 - 2.5},${y - 2.5}h5v5h-5Z`).join(" "))
      .join(" "),
  };
}

/**
 * The Thar at dusk: pale far dunes, the near dunes rippled with wind lines, the crest the camel caravan
 * walks along, and the dune the camp stands on. Shared by the hero, the trip list and the link preview.
 */
export function desertShapes(bottom = 900) {
  const ripples = (y: number, n: number, seed: number) =>
    Array.from({ length: n }, (_, i) => {
      const x = 40 + ((i + rnd(seed, i) * 0.7) * 1160) / n;
      return `M${x.toFixed(0)},${(y + rnd(seed, i + 9) * 34).toFixed(0)} h${(36 + rnd(seed, i + 3) * 60).toFixed(0)}`;
    }).join(" ");
  return {
    far: ridgePath({ y: 468, amp: 26, seed: 301, bumps: 3, bottom }),
    mid: ridgePath({ y: 500, amp: 22, seed: 307, bumps: 2, bottom }),
    midRipples: ripples(512, 9, 311),
    crest: `M-60,${bottom} L-60,538 C200,522 420,530 640,524 S1020,528 1260,520 L1260,${bottom}Z`,
    near: `M-60,${bottom} L-60,552 C140,532 330,544 520,554 S900,534 1260,548 L1260,${bottom}Z`,
    nearRipples: ripples(566, 8, 317),
  };
}

/**
 * Tiger's Nest (Paro Taktsang) in outline, the right end of its ledge at (0, 0) and the temples stretching left:
 * three white blocks with maroon bands, stepped gold roofs and the buttresses that hold the ledge to the cliff.
 * Shared by the hero, the trip list and the link preview.
 */
export function nestShapes() {
  return {
    ledge: "M-176,0 H12 V10 H-176Z M-166,10 L-182,58 L-146,10Z M-64,10 L-88,62 L-36,10Z",
    walls: "M-120,0 V-40 H-52 V0Z M-52,0 V-62 H-4 V0Z M-168,0 V-26 H-120 V0Z",
    bands: "M-120,-40 V-30 H-52 V-40Z M-52,-62 V-52 H-4 V-62Z M-168,-26 V-18 H-120 V-26Z",
    roofs: "M-130,-40 L-102,-60 H-70 L-42,-40Z M-112,-60 L-86,-78 L-60,-60Z M-62,-62 L-40,-84 H-16 L6,-62Z M-48,-84 L-28,-104 L-8,-84Z M-176,-26 L-144,-46 L-112,-26Z",
    roofShade: "M-86,-60 H-70 L-42,-40 H-86Z M-28,-84 H-16 L6,-62 H-28Z M-28,-104 L-8,-84 H-28Z M-144,-46 L-112,-26 H-144Z",
    finials: "M-86,-78 V-92 M-28,-104 V-120 M-144,-46 V-58",
    windows: "M-108,-24 h8 v11 h-8Z M-90,-24 h8 v11 h-8Z M-72,-24 h8 v11 h-8Z M-42,-42 h8 v13 h-8Z M-24,-42 h8 v13 h-8Z M-156,-12 h7 v9 h-7Z",
  };
}

/**
 * Paro at dawn: a far snow range, the sheer cliff Tiger's Nest stands on (with the shelf it sits on at y = 334),
 * the pilgrim trail up its left flank, a pine hill and the near ground. Shared by the hero and the link preview.
 */
export function bhutanShapes(bottom = 900) {
  return {
    far: snowRange({ y: 474, amp: 210, seed: 401, n: 5, cap: 0.45, bottom }),
    cliff: `M240,${bottom} L240,540 L310,500 L336,420 L336,334 L520,334 L516,250 L524,196 L566,150 L640,168 L700,226 L760,300 L840,400 L940,520 L1000,${bottom}Z`,
    cliffShade: `M640,168 L700,226 L760,300 L840,400 L940,520 L1000,${bottom} L760,${bottom} L740,430 L690,330 L650,240Z`,
    trail: "M268,540 L322,508 L286,476 L330,446 L304,418 L334,388 L350,340",
    hills: forestRidge({ y: 548, amp: 22, seed: 409, trees: 20, hMin: 56, hMax: 104, bottom }),
    near: `M-60,${bottom} L-60,574 C200,558 400,582 640,568 S1040,554 1260,572 L1260,${bottom}Z`,
  };
}

/**
 * A living root bridge: two decks of woven fig roots slung between two banks, `w` apart, the left foot of the
 * lower deck at (0, 0). The upper deck stands 68 above it. Shared by the hero, the trip list and the link preview.
 */
export function rootBridgeShapes(w = 296) {
  const lowY = 0, upY = -68, lowSag = 20, upSag = 16;
  const deck = (y0: number, sag: number, dy = 0) => `M0,${y0 + dy} Q${w / 2},${y0 + dy + sag * 2} ${w},${y0 + dy}`;
  const at = (t: number, y0: number, sag: number) => y0 + sag * 4 * t * (1 - t);
  const f = (n: number) => n.toFixed(1);
  // hanging roots that tie the two decks together, a little slanted like real ones
  const ties = Array.from({ length: 9 }, (_, i) => {
    const t = 0.08 + i * 0.105;
    const x = w * t, lean = (rnd(71, i) - 0.5) * 9;
    return `M${f(x)},${f(at(t, upY, upSag))} L${f(x + lean)},${f(at(t, lowY, lowSag))}`;
  }).join(" ");
  // loose roots dangling below the lower deck, some long, some short
  const drips = Array.from({ length: 12 }, (_, i) => {
    const t = 0.05 + i * 0.082;
    const x = w * t, y = at(t, lowY, lowSag), len = 14 + rnd(73, i) * 34;
    return `M${f(x)},${f(y)} q${f((rnd(74, i) - 0.5) * 8)},${f(len * 0.5)} ${f((rnd(75, i) - 0.5) * 6)},${f(len)}`;
  }).join(" ");
  return {
    w,
    lower: deck(lowY, lowSag),
    lowerTop: deck(lowY, lowSag, -5),
    upper: deck(upY, upSag),
    upperTop: deck(upY, upSag, -4),
    /** where the walkers' feet go: a hair above each deck, left to right */
    walkUp: deck(upY, upSag, -9),
    walkLow: deck(lowY, lowSag, -9),
    ties,
    drips,
  };
}

/**
 * Sohra in the clouds: a pale far range, a green nearer range, the dark gorge wall with the waterfall lip on it
 * (the fall's centre line is x = 770), and the river in front. Shared by the hero and the link preview.
 */
export function meghalayaShapes(bottom = 900) {
  const lip = Array.from({ length: 11 }, (_, i) => {
    const x = 566 + i * 40, y = 292 - Math.sin(i * 0.55) * 36 - rnd(81, i) * 6, r = 20 + rnd(82, i) * 12;
    return { x, y, r };
  });
  return {
    far: ridgePath({ y: 410, amp: 86, seed: 77, bumps: 3, bottom }),
    mid: ridgePath({ y: 468, amp: 64, seed: 83, bumps: 4, bottom }),
    wall: `M560,${bottom} L560,336 L600,306 L650,296 L702,264 L770,252 L840,264 L902,284 L960,302 L1012,342 L1012,${bottom}Z`,
    wallShade: `M770,252 L840,264 L902,284 L960,302 L1012,342 L1012,${bottom} L800,${bottom} L808,430 L790,330Z`,
    fall: "M754,252 H788 L800,556 H742Z",
    fallLines: [762, 770, 778].map((x, i) => ({ d: `M${x},258 L${x + (i - 1) * 6},552`, delay: i * -0.37 })),
    lip,
    /** the left and right banks the bridge is slung between; their inner feet are at x = 574 and x = 870 */
    bankL: `M-400,${bottom} L-400,548 C-100,530 200,506 360,490 C430,470 510,466 574,478 L626,${bottom}Z`,
    bankR: `M1600,${bottom} L1600,548 C1400,530 1200,512 1060,490 C990,470 920,468 870,478 L826,${bottom}Z`,
    trunkL: "M508,490 C514,446 520,410 524,368 L556,368 C560,410 566,446 580,486Z",
    trunkR: "M868,486 C880,446 886,410 890,368 L922,368 C926,410 932,446 940,490Z",
    canopyL: [[486, 336, 52], [538, 312, 46], [562, 352, 40], [446, 366, 36]] as [number, number, number][],
    canopyR: [[912, 330, 54], [866, 310, 44], [958, 358, 42], [884, 354, 38]] as [number, number, number][],
    river: `M-60,${bottom} L-60,560 C200,552 400,566 640,558 S1040,552 1260,562 L1260,${bottom}Z`,
    bed: `M-60,${bottom} L-60,598 C260,590 560,606 840,596 S1100,590 1260,600 L1260,${bottom}Z`,
  };
}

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

/**
 * Lakshadweep at sunrise: the open sea out to the horizon, a paler lagoon wrapping a sand islet, the reef line
 * where the swell breaks, and dark coral heads under the clear water. Shared by the hero, the trip list and the
 * link preview.
 */
export function lakshadweepShapes(bottom = 900) {
  return {
    sea: `M-60,${bottom} L-60,404 H1260 V${bottom}Z`,
    lagoon: `M-60,${bottom} L-60,478 C160,458 360,492 600,470 S1020,456 1260,476 L1260,${bottom}Z`,
    reef: "M-60,476 C160,456 360,490 600,468 S1020,454 1260,474",
    islet: "M420,516 C470,490 560,482 640,484 C720,486 790,496 830,516 C760,528 480,530 420,516Z",
    shallows: "M380,520 C440,496 560,488 640,490 C740,492 840,504 880,522 C800,540 460,542 380,520Z",
    coral: "M150,560 c14,-16 34,-12 44,2 c16,-8 30,2 26,14 h-72Z M980,552 c14,-14 32,-10 40,4 c14,-6 26,4 22,14 h-64Z M300,590 c12,-12 28,-8 36,4 c12,-6 24,2 20,12 h-58Z",
    glint: "M490 418 h24 M472 432 h60 M456 448 h92 M500 464 h14",
    ripples: "M110 506 h70 M960 500 h110 M220 560 h90 M860 574 h80 M40 596 h70",
    swell: `M-60,${bottom} L-60,586 C110,568 250,604 430,588 S760,566 940,592 S1160,582 1260,574 L1260,${bottom}Z`,
  };
}

/** A rainforest canopy silhouette from x0 to x1 on the line y: overlapping round crowns, highest where `peak` says (0 to 1). */
function canopy(x0: number, x1: number, y: number, h: number, seed: number, n: number, peak = 0.5) {
  const pts = Array.from({ length: n + 1 }, (_, i) => {
    const u = i / n;
    const rise = u < peak ? Math.sin((u / peak) * (Math.PI / 2)) : Math.cos(((u - peak) / (1 - peak)) * (Math.PI / 2));
    return [x0 + (x1 - x0) * u, y - h * rise * (0.86 + 0.14 * rnd(seed, i))];
  });
  return `M${x0},${y} ` + pts.slice(1).map(([x, py], i) => {
    const r = (Math.hypot(x - pts[i][0], py - pts[i][1]) * 0.56).toFixed(1);
    return `A${r},${r} 0 0 1 ${x.toFixed(1)},${py.toFixed(1)}`;
  }).join(" ") + "Z";
}

/**
 * The Andamans on a clear day: open sea, low forested islands on the horizon, a rainforest headland with its own
 * strip of sand, a turquoise bay and a white beach curving across the front. Shared by the hero and the link preview.
 */
export function radhanagarShapes(bottom = 900) {
  return {
    sea: `M-60,${bottom} L-60,404 H1260 V${bottom}Z`,
    farIsles: `${canopy(300, 470, 406, 26, 5, 11, 0.4)} ${canopy(960, 1210, 406, 34, 8, 14, 0.6)}`,
    headBack: canopy(640, 1010, 432, 104, 11, 15, 0.72),
    headFront: canopy(676, 1010, 440, 72, 23, 17, 0.8),
    headSand: "M628,440 C680,428 860,430 1016,436 C960,452 720,454 628,440Z",
    bay: `M-60,${bottom} L-60,470 C180,452 380,486 620,466 S1040,452 1260,470 L1260,${bottom}Z`,
    coral: "M250,506 c16,-12 38,-8 48,4 c18,-6 32,4 28,12 h-80Z M560,496 c12,-9 30,-7 38,3 c14,-5 24,3 21,9 h-62Z M900,500 c14,-10 34,-8 42,3 c14,-5 26,3 22,11 h-68Z",
    shallows: `M-60,${bottom} L-60,522 C160,508 380,548 600,530 S1020,498 1260,516 L1260,${bottom}Z`,
    foam: "M-60,548 C160,536 380,574 600,556 S1020,522 1260,540",
    beach: `M-60,${bottom} L-60,552 C160,540 380,578 600,560 S1020,526 1260,544 L1260,${bottom}Z`,
    dune: `M-60,${bottom} L-60,590 C200,578 440,606 700,590 S1080,566 1260,580 L1260,${bottom}Z`,
    ripples: "M120 436 h60 M360 448 h80 M540 440 h40 M1080 446 h90 M700 482 h70 M420 516 h60 M1040 488 h50",
  };
}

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
