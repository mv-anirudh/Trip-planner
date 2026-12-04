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
