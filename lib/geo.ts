import "server-only";
import { readFileSync } from "node:fs";
import path from "node:path";
import type { Trip } from "./schema";

/**
 * Build-time route preview: projects the route, clips the real state outlines
 * (DataMeet India boundaries, CC BY 2.5 IN) to the route's box and returns small
 * SVG paths. Nothing here ships to the browser except the resulting markup.
 */

type LonLat = [number, number];
type Feature = { properties: { ST_NM: string }; geometry: { type: "Polygon" | "MultiPolygon"; coordinates: number[][][] | number[][][][] } };

let states: Feature[] | null = null;
function loadStates(): Feature[] {
  if (!states) {
    const file = path.join(process.cwd(), "data", "india-states.geojson");
    states = (JSON.parse(readFileSync(file, "utf8")) as { features: Feature[] }).features;
  }
  return states;
}

/** Sutherland–Hodgman: clip a ring to an axis-aligned box. */
function clipRing(ring: LonLat[], [x0, y0, x1, y1]: [number, number, number, number]): LonLat[] {
  type Edge = { inside: (p: LonLat) => boolean; cut: (a: LonLat, b: LonLat) => LonLat };
  const lerpX = (a: LonLat, b: LonLat, x: number): LonLat => [x, a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0])];
  const lerpY = (a: LonLat, b: LonLat, y: number): LonLat => [a[0] + ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1]), y];
  const edges: Edge[] = [
    { inside: (p) => p[0] >= x0, cut: (a, b) => lerpX(a, b, x0) },
    { inside: (p) => p[0] <= x1, cut: (a, b) => lerpX(a, b, x1) },
    { inside: (p) => p[1] >= y0, cut: (a, b) => lerpY(a, b, y0) },
    { inside: (p) => p[1] <= y1, cut: (a, b) => lerpY(a, b, y1) },
  ];
  let out = ring;
  for (const e of edges) {
    const input = out;
    out = [];
    if (!input.length) break;
    let prev = input[input.length - 1];
    for (const cur of input) {
      if (e.inside(cur)) {
        if (!e.inside(prev)) out.push(e.cut(prev, cur));
        out.push(cur);
      } else if (e.inside(prev)) out.push(e.cut(prev, cur));
      prev = cur;
    }
  }
  return out;
}

/** Douglas–Peucker in projected units. */
function simplify(pts: [number, number][], tol: number): [number, number][] {
  if (pts.length < 4) return pts;
  const keep = new Uint8Array(pts.length);
  keep[0] = keep[pts.length - 1] = 1;
  const stack: [number, number][] = [[0, pts.length - 1]];
  while (stack.length) {
    const [a, b] = stack.pop()!;
    const [ax, ay] = pts[a], [bx, by] = pts[b];
    const dx = bx - ax, dy = by - ay, len = Math.hypot(dx, dy) || 1e-9;
    let best = -1, idx = -1;
    for (let i = a + 1; i < b; i++) {
      const d = Math.abs(dy * pts[i][0] - dx * pts[i][1] + bx * ay - by * ax) / len;
      if (d > best) { best = d; idx = i; }
    }
    if (best > tol) { keep[idx] = 1; stack.push([a, idx], [idx, b]); }
  }
  return pts.filter((_, i) => keep[i]);
}

export type PreviewPin = { n: number; name: string; nameMl: string; x: number; y: number; label: "right" | "left" | "above" | "below" | null };
/** A stop far outside the map (e.g. the home city), shown as an arrow chip on the map edge. */
export type OffMapStop = { n: number; name: string; nameMl: string; x: number; y: number; edge: "left" | "right" | "top" | "bottom" };
export type RoutePreview = {
  width: number;
  height: number;
  states: { name: string; d: string; home: boolean }[];
  stateLabels: { name: string; x: number; y: number }[];
  legs: { d: string; mode: string; approx: boolean }[];
  pins: PreviewPin[];
  offMap: OffMapStop[];
};

const W = 1000; // viewBox width; height follows the route's shape

const km = (a: LonLat, b: LonLat) => {
  const kx = 111.32 * Math.cos((((a[1] + b[1]) / 2) * Math.PI) / 180);
  return Math.hypot((a[0] - b[0]) * kx, (a[1] - b[1]) * 110.6);
};

export function routePreview(trip: Trip, opts: { renderWidth?: number } = {}): RoutePreview {
  const { stops, lineGeoJSON } = trip.route;
  const stopPts = stops.map((s) => [s.lon, s.lat] as LonLat);

  // If the start city is far from everything else (Kochi → the hills, Kerala → Spiti),
  // frame the destination and point to the start from the map edge instead.
  const far = new Set<number>();
  if (stops.length >= 3) {
    const rest = stopPts.slice(1);
    let restSpan = 0;
    for (const a of rest) for (const b of rest) restSpan = Math.max(restSpan, km(a, b));
    const gap = Math.min(...rest.map((b) => km(stopPts[0], b)));
    if (gap > 1.5 * Math.max(restSpan, 10)) {
      stops.forEach((s, i) => {
        if (km(stopPts[i], stopPts[0]) < 0.5 * gap) far.add(i); // the start, and anything near it (a return leg)
      });
    }
  }
  const focus = stopPts.filter((_, i) => !far.has(i));

  let minX = Math.min(...focus.map((p) => p[0])), maxX = Math.max(...focus.map((p) => p[0]));
  let minY = Math.min(...focus.map((p) => p[1])), maxY = Math.max(...focus.map((p) => p[1]));
  // let route bends near the focus widen the frame a little (jeep loops, hairpins)
  const gx = (maxX - minX) * 0.25, gy = (maxY - minY) * 0.25;
  for (const f of lineGeoJSON.features)
    for (const [x, y] of f.geometry.coordinates as LonLat[])
      if (x >= minX - gx && x <= maxX + gx && y >= minY - gy && y <= maxY + gy) {
        minX = Math.min(minX, x); maxX = Math.max(maxX, x); minY = Math.min(minY, y); maxY = Math.max(maxY, y);
      }
  const lat0 = (minY + maxY) / 2;
  const kx = Math.cos((lat0 * Math.PI) / 180);

  // pad, then keep it close to square: phones need the height for labels
  let spanX = (maxX - minX) * kx, spanY = maxY - minY;
  const pad = 0.16 * Math.max(spanX, spanY);
  spanX += 2 * pad; spanY += 2 * pad;
  const aspect = spanX / spanY;
  if (aspect > 1.25) spanY = spanX / 1.25;
  if (aspect < 0.9) spanX = spanY * 0.9;
  const cx = (minX + maxX) / 2, cy = (minY + maxY) / 2;
  minX = cx - spanX / kx / 2; maxX = cx + spanX / kx / 2;
  minY = cy - spanY / 2; maxY = cy + spanY / 2;

  const H = Math.round((W * spanY) / spanX);
  const P = ([lon, lat]: LonLat): [number, number] => [((lon - minX) / (maxX - minX)) * W, ((maxY - lat) / (maxY - minY)) * H];
  const fmt = (pts: [number, number][], close: boolean) =>
    "M" + pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join("L") + (close ? "Z" : "");

  // states, clipped to a box a little bigger than the view
  const mx = (maxX - minX) * 0.05, my = (maxY - minY) * 0.05;
  const box: [number, number, number, number] = [minX - mx, minY - my, maxX + mx, maxY + my];
  const homeState = stateAt(stops[0].lon, stops[0].lat);
  const outStates: RoutePreview["states"] = [];
  const area: Record<string, { a: number; x: number; y: number }> = {};
  for (const f of loadStates()) {
    const polys = (f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates) as number[][][][];
    let d = "";
    for (const poly of polys) {
      const ring = poly[0] as LonLat[];
      if (!ring.some(([x, y]) => x >= box[0] && x <= box[2] && y >= box[1] && y <= box[3]) && !ringCovers(ring, box)) continue;
      const clipped = clipRing(ring, box);
      if (clipped.length < 3) continue;
      const proj = simplify(clipped.map(P), 1.2);
      d += fmt(proj, true);
      const a = Math.abs(proj.reduce((s, p, i) => { const q = proj[(i + 1) % proj.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
      const c = centroid(proj);
      const cur = area[f.properties.ST_NM];
      if (!cur || a > cur.a) area[f.properties.ST_NM] = { a, ...c };
    }
    if (d) outStates.push({ name: f.properties.ST_NM, d, home: f.properties.ST_NM === homeState });
  }
  const stateLabels = Object.entries(area)
    .filter(([, v]) => v.a > W * H * 0.08)
    .map(([name, v]) => ({ name, x: v.x, y: v.y }));

  const legs = lineGeoJSON.features.map((f) => ({
    d: fmt(simplify((f.geometry.coordinates as LonLat[]).map(P), 0.6), false),
    mode: f.properties.mode,
    approx: f.properties.approx,
  }));

  // label placement: greedy, in rendered pixels, so chips don't overlap each other or pins
  const rw = opts.renderWidth ?? 350;
  const k = rw / W;
  const placed: [number, number, number, number][] = [];
  const pinsPx = stops.map((s) => P([s.lon, s.lat]));
  pinsPx.forEach(([x, y]) => placed.push([x * k - 13, y * k - 13, x * k + 13, y * k + 13]));
  const Hpx = H * k;
  placed.push([rw - 170, Hpx - 60, rw, Hpx]); // "Open live map" button
  stops.forEach((s, i) => {
    if (!far.has(i)) return;
    const [x, y] = P([s.lon, s.lat]);
    const dx = x - W / 2, dy = y - H / 2;
    const t = Math.min(dx ? W / 2 / Math.abs(dx) : Infinity, dy ? H / 2 / Math.abs(dy) : Infinity);
    const ex = (W / 2 + dx * t) * k, ey = (H / 2 + dy * t) * k;
    placed.push([ex - 165, ey - 26, ex + 165, ey + 26]); // edge chip is ~155px wide, anchored at the edge
  });
  const hit = (r: [number, number, number, number]) =>
    r[0] < 2 || r[1] < 2 || r[2] > rw - 2 || r[3] > H * k - 2 || placed.some((q) => r[0] < q[2] && r[2] > q[0] && r[1] < q[3] && r[3] > q[1]);
  const pins: PreviewPin[] = stops.flatMap((s, i) => {
    if (far.has(i)) return [];
    const [x, y] = pinsPx[i];
    const px = x * k, py = y * k;
    const w = Math.max(s.nameMl.length * 10, s.name.length * 6.4) + 22, h = 38;
    const tries: [PreviewPin["label"], [number, number, number, number]][] = [
      ["right", [px + 16, py - h / 2, px + 16 + w, py + h / 2]],
      ["left", [px - 16 - w, py - h / 2, px - 16, py + h / 2]],
      ["above", [px - w / 2, py - 16 - h, px + w / 2, py - 16]],
      ["below", [px - w / 2, py + 16, px + w / 2, py + 16 + h]],
    ];
    let label: PreviewPin["label"] = null;
    for (const [side, r] of tries) {
      if (!hit(r)) { placed.push(r); label = side; break; }
    }
    return [{ n: i + 1, name: s.name, nameMl: s.nameMl, x: (x / W) * 100, y: (y / H) * 100, label }];
  });

  // off-map stops: where the line from the map centre towards them leaves the frame
  const seen = new Set<string>();
  const offMap: OffMapStop[] = stops.flatMap((s, i) => {
    if (!far.has(i) || seen.has(s.name)) return [];
    seen.add(s.name);
    const [x, y] = P([s.lon, s.lat]);
    const dx = x - W / 2, dy = y - H / 2;
    const t = Math.min(dx ? (W / 2) / Math.abs(dx) : Infinity, dy ? (H / 2) / Math.abs(dy) : Infinity);
    const ex = W / 2 + dx * t, ey = H / 2 + dy * t;
    const edge: OffMapStop["edge"] = ex <= 1 ? "left" : ex >= W - 1 ? "right" : ey <= 1 ? "top" : "bottom";
    const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
    return [{ n: i + 1, name: s.name, nameMl: s.nameMl, x: clamp((ex / W) * 100, 4, 96), y: clamp((ey / H) * 100, 12, 88), edge }];
  });

  return { width: W, height: H, states: outStates, stateLabels, legs, pins, offMap };
}

function centroid(pts: [number, number][]) {
  const n = pts.length;
  return { x: pts.reduce((s, p) => s + p[0], 0) / n, y: pts.reduce((s, p) => s + p[1], 0) / n };
}

function pointInRing(x: number, y: number, ring: number[][]) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i], [xj, yj] = ring[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}
function ringCovers(ring: number[][], box: [number, number, number, number]) {
  return pointInRing((box[0] + box[2]) / 2, (box[1] + box[3]) / 2, ring);
}
function stateAt(lon: number, lat: number): string | null {
  for (const f of loadStates()) {
    const polys = (f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates) as number[][][][];
    if (polys.some((p) => pointInRing(lon, lat, p[0]))) return f.properties.ST_NM;
  }
  return null;
}
