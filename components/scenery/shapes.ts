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
