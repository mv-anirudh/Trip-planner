import "server-only";
import { readFileSync } from "node:fs";
import path from "node:path";
import type { Trip } from "./schema";

/**
 * Build-time route preview: projects the route, clips the real state outlines
 * (DataMeet India boundaries, CC BY 2.5 IN; Natural Earth countries, public domain) to the route's box and returns small
 * SVG paths. Nothing here ships to the browser except the resulting markup.
 */

type LonLat = [number, number];
type Feature = { properties: { ST_NM: string }; geometry: { type: "Polygon" | "MultiPolygon"; coordinates: number[][][] | number[][][][] } };

let states: Feature[] | null = null;
function loadStates(): Feature[] {
  if (!states) {
    // India's states, plus whole countries for the trips abroad (scripts/neighbour-countries.mjs)
    states = ["india-states.geojson", "countries.geojson"].flatMap(
      (name) => (JSON.parse(readFileSync(path.join(process.cwd(), "data", name), "utf8")) as { features: Feature[] }).features,
    );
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

/**
 * Drop a ring's repeated closing point: simplify() measures from the first point to the last, and a ring that
 * never touches the frame edge (a whole state or island in view) would otherwise collapse to nothing.
 */
function openRing(ring: LonLat[]): LonLat[] {
  const a = ring[0], b = ring[ring.length - 1];
  return ring.length > 1 && a[0] === b[0] && a[1] === b[1] ? ring.slice(0, -1) : ring;
}

export type PreviewPin = {
  /** Stop numbers in this pin (close stops share one pin). */
  nums: number[];
  name: string;
  nameMl: string;
  x: number;
  y: number;
  label: "right" | "left" | "above" | "below" | "ne" | "nw" | "sw" | null;
  /** When the travelling vehicle reaches it, in ms from the start of the route animation. */
  t: number;
};
/** A stop far outside the map (e.g. the home city), shown as an arrow chip on the map edge. */
export type OffMapStop = { n: number; name: string; nameMl: string; x: number; y: number; edge: "left" | "right" | "top" | "bottom" };
export type TrailLeg = { d: string; mode: string; approx: boolean; t0: number; dur: number };
export type ClosedLeg = { d: string; note: string; x: number; y: number };
export type RoutePreview = {
  width: number;
  height: number;
  states: { name: string; d: string; home: boolean }[];
  legs: TrailLeg[];
  closed: ClosedLeg[];
  pins: PreviewPin[];
  offMap: OffMapStop[];
  /** Length of the whole route animation in ms. */
  total: number;
  /** Whether the frame is near the coast; inland maps get a land background, not sea. */
  coastal: boolean;
  /** Small "where is this" map for close-ups that sit inside one state; 0–100 units, frame as x, y, w, h. */
  locator: { states: { name: string; d: string }[]; frame: [number, number, number, number]; home: string | null; /** Moved to the top left, because a pin sits in the top right. */ left: boolean } | null;
  /** The stops the preview frames (without a far-away start), as [[west, south], [east, north]]: the live map opens on these. */
  focusBounds: [LonLat, LonLat];
};

const W = 1000; // viewBox width; height follows the route's shape

const km = (a: LonLat, b: LonLat) => {
  const kx = 111.32 * Math.cos((((a[1] + b[1]) / 2) * Math.PI) / 180);
  return Math.hypot((a[0] - b[0]) * kx, (a[1] - b[1]) * 110.6);
};
const segLen = (pts: [number, number][]) => pts.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]), 0);

export function routePreview(trip: Trip, opts: { renderWidth?: number; /** Keep every stop in the frame, even a far-off first one. */ frameAll?: boolean } = {}): RoutePreview {
  const { stops, lineGeoJSON } = trip.route;
  const stopPts = stops.map((s) => [s.lon, s.lat] as LonLat);
  const trailFeatures = lineGeoJSON.features.filter((f) => f.properties.mode !== "closed");
  const closedFeatures = lineGeoJSON.features.filter((f) => f.properties.mode === "closed");

  // If the start is far from everything else (Kochi → the hills, Kerala → Spiti),
  // frame the destination and point to the start from the map edge instead.
  const far = new Set<number>();
  if (stops.length >= 3 && !opts.frameAll) {
    const rest = stopPts.slice(1);
    let restSpan = 0;
    for (const a of rest) for (const b of rest) restSpan = Math.max(restSpan, km(a, b));
    const gap = Math.min(...rest.map((b) => km(stopPts[0], b)));
    if (gap > 1.5 * Math.max(restSpan, 10)) {
      stops.forEach((_, i) => {
        if (km(stopPts[i], stopPts[0]) < 0.5 * gap) far.add(i);
      });
    }
  }
  const focus = stopPts.filter((_, i) => !far.has(i));
  const focusBounds: [LonLat, LonLat] = [
    [Math.min(...focus.map((p) => p[0])), Math.min(...focus.map((p) => p[1]))],
    [Math.max(...focus.map((p) => p[0])), Math.max(...focus.map((p) => p[1]))],
  ];

  let minX = Math.min(...focus.map((p) => p[0])), maxX = Math.max(...focus.map((p) => p[0]));
  let minY = Math.min(...focus.map((p) => p[1])), maxY = Math.max(...focus.map((p) => p[1]));
  // let route bends near the focus widen the frame a little (jeep loops, hairpins)
  const gx = (maxX - minX) * 0.25, gy = (maxY - minY) * 0.25;
  for (const f of trailFeatures.filter((f) => f.properties.mode !== "train" && f.properties.mode !== "flight"))
    for (const [x, y] of f.geometry.coordinates as LonLat[])
      if (x >= minX - gx && x <= maxX + gx && y >= minY - gy && y <= maxY + gy) {
        minX = Math.min(minX, x); maxX = Math.max(maxX, x); minY = Math.min(minY, y); maxY = Math.max(maxY, y);
      }
  const lat0 = (minY + maxY) / 2;
  const kx = Math.cos((lat0 * Math.PI) / 180);

  // pad, then keep it close to square: phones need the height for labels.
  // The bottom gets extra room for the replay and "Open live map" buttons, and the side
  // where a far start lies gets room for its "from Kochi" chip, so neither covers a stop.
  const base = Math.max((maxX - minX) * kx, maxY - minY, 0.05);
  const pad = { l: 0.2 * base, r: 0.2 * base, t: 0.2 * base, b: 0.38 * base };
  const ccx = (minX + maxX) / 2, ccy = (minY + maxY) / 2;
  const chipSides = new Set<keyof typeof pad>();
  for (const i of far) {
    const dx = (stopPts[i][0] - ccx) * kx, dy = stopPts[i][1] - ccy;
    chipSides.add(Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? "l" : "r") : dy < 0 ? "b" : "t");
  }
  for (const side of chipSides) pad[side] += 0.28 * base;
  minX -= pad.l / kx; maxX += pad.r / kx; minY -= pad.b; maxY += pad.t;
  let spanX = (maxX - minX) * kx, spanY = maxY - minY;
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
  for (const f of loadStates()) {
    const polys = (f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates) as number[][][][];
    let d = "";
    for (const poly of polys) {
      const ring = poly[0] as LonLat[];
      if (!ring.some(([x, y]) => x >= box[0] && x <= box[2] && y >= box[1] && y <= box[3]) && !ringCovers(ring, box)) continue;
      const clipped = clipRing(ring, box);
      if (clipped.length < 3) continue;
      const pts = simplify(openRing(clipped).map(P), 1.2);
      if (pts.length > 2) d += fmt(pts, true);
    }
    if (d) outStates.push({ name: f.properties.ST_NM, d, home: f.properties.ST_NM === homeState });
  }

  // A close-up inside one state shows no boundaries at all, so add a small locator map:
  // the states around it, with the frame marked.
  let locator: RoutePreview["locator"] = null;
  if (outStates.length <= 1) {
    const half = 4.5; // degrees of latitude either side
    const lb: [number, number, number, number] = [cx - half / kx, cy - half, cx + half / kx, cy + half];
    const L = ([lon, lat]: LonLat): [number, number] => [((lon - lb[0]) / (lb[2] - lb[0])) * 100, ((lb[3] - lat) / (lb[3] - lb[1])) * 100];
    const shapes: { name: string; d: string }[] = [];
    for (const f of loadStates()) {
      const polys = (f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates) as number[][][][];
      let d = "";
      for (const poly of polys) {
        const ring = poly[0] as LonLat[];
        if (!ring.some(([x, y]) => x >= lb[0] && x <= lb[2] && y >= lb[1] && y <= lb[3]) && !ringCovers(ring, lb)) continue;
        const clipped = clipRing(ring, lb);
        if (clipped.length < 3) continue;
        const pts = simplify(openRing(clipped).map(L), 0.6);
        if (pts.length > 2) d += fmt(pts, true);
      }
      if (d) shapes.push({ name: f.properties.ST_NM, d });
    }
    const [fx0, fy0] = L([minX, maxY]), [fx1, fy1] = L([maxX, minY]);
    locator = { states: shapes, frame: [fx0, fy0, Math.max(fx1 - fx0, 3), Math.max(fy1 - fy0, 3)], home: stateAt(cx, cy), left: false };
  }

  // ---- the trail: legs trimmed to the frame, timed so the vehicle rides the drawing head ----
  const inFrame = ([x, y]: [number, number]) => x >= -0.12 * W && x <= 1.12 * W && y >= -0.12 * H && y <= 1.12 * H;
  const trimmed = trailFeatures.map((f) => {
    const pts = simplify((f.geometry.coordinates as LonLat[]).map(P), 0.6);
    const first = pts.findIndex(inFrame);
    let last = -1;
    for (let i = pts.length - 1; i >= 0; i--) if (inFrame(pts[i])) { last = i; break; }
    const kept = first === -1 ? pts.slice(-2) : pts.slice(Math.max(0, first - 1), Math.min(pts.length, last + 2));
    return { f, pts: kept, len: segLen(kept) };
  });
  const totalLen = trimmed.reduce((s, l) => s + l.len, 0) || 1;
  const PER_LEG = 280, MOVING = 2700; // ms: a beat per leg, plus travel time shared by length
  let clock = 250;
  const legs: TrailLeg[] = trimmed.map((l) => {
    const dur = Math.round(PER_LEG + (MOVING * l.len) / totalLen);
    const leg = { d: fmt(l.pts, false), mode: l.f.properties.mode, approx: l.f.properties.approx, t0: clock, dur };
    clock += dur;
    return leg;
  });
  const total = clock;

  // when does the vehicle reach each stop: first leg passing near it
  const reachTime = (pt: [number, number]) => {
    for (let li = 0; li < trimmed.length; li++) {
      const pts = trimmed[li].pts;
      let acc = 0, best = Infinity, bestAcc = 0;
      for (let i = 0; i < pts.length; i++) {
        if (i > 0) acc += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
        const d = Math.hypot(pts[i][0] - pt[0], pts[i][1] - pt[1]);
        if (d < best) { best = d; bestAcc = acc; }
      }
      if (best < W * 0.025) return Math.round(legs[li].t0 + legs[li].dur * (bestAcc / (trimmed[li].len || 1)));
    }
    return total;
  };



  // ---- pins: merge stops that would overlap, then place labels without collisions ----
  const rw = opts.renderWidth ?? 350;
  const k = rw / W;
  const groups: { idx: number[]; x: number; y: number; pts: [number, number][] }[] = [];
  stops.forEach((s, i) => {
    if (far.has(i)) return;
    const [x, y] = P([s.lon, s.lat]);
    // join a group if within reach of any of its stops, so pins never overlap
    const g = groups.find((g) => g.pts.some(([gx, gy]) => Math.hypot((gx - x) * k, (gy - y) * k) < 24));
    if (g) { g.idx.push(i); g.pts.push([x, y]); }
    else groups.push({ idx: [i], x, y, pts: [[x, y]] });
  });

  // closed roads: put the note where it is farthest from every pin
  const closed: ClosedLeg[] = closedFeatures.map((f) => {
    const pts = simplify((f.geometry.coordinates as LonLat[]).map(P), 0.6);
    const inside = pts.filter(([x, y]) => x > W * 0.15 && x < W * 0.85 && y > H * 0.08 && y < H * 0.92);
    const pick = (inside.length ? inside : pts).reduce(
      (best, p) => {
        const d = Math.min(...groups.map((g) => Math.hypot(g.x - p[0], g.y - p[1])));
        return d > best.d ? { p, d } : best;
      },
      { p: pts[0], d: -1 },
    ).p;
    return { d: fmt(pts, false), note: f.properties.note ?? "Closed", x: (pick[0] / W) * 100, y: (pick[1] / H) * 100 };
  });

  const placed: [number, number, number, number][] = [];
  groups.forEach(({ x, y }) => placed.push([x * k - 14, y * k - 14, x * k + 14, y * k + 14]));
  const Hpx = H * k;
  // the still close-up (frameAll) has no buttons, so its labels can use the bottom edge
  if (!opts.frameAll) {
    placed.push([rw - 170, Hpx - 60, rw, Hpx]); // "Open live map" button
    placed.push([0, Hpx - 60, 60, Hpx]); // replay button
  }
  if (locator) {
    locator.left = groups.some((g) => g.x * k > rw - 106 && g.y * k < 106) && !groups.some((g) => g.x * k < 106 && g.y * k < 106);
    placed.push(locator.left ? [0, 0, 92, 92] : [rw - 92, 0, rw, 92]);
  }
  stops.forEach((s, i) => {
    if (!far.has(i)) return;
    const [x, y] = P([s.lon, s.lat]);
    const dx = x - W / 2, dy = y - H / 2;
    const t = Math.min(dx ? W / 2 / Math.abs(dx) : Infinity, dy ? H / 2 / Math.abs(dy) : Infinity);
    const ex = (W / 2 + dx * t) * k, ey = (H / 2 + dy * t) * k;
    // edge chip is ~160px wide and ~44px tall; on the bottom edge it sits above the map buttons
    const cx2 = Math.min(rw * 0.78, Math.max(rw * 0.22, ex));
    if (ey >= Hpx - 1) placed.push([cx2 - 85, Hpx - 116, cx2 + 85, Hpx - 64]);
    else if (ex <= 1) placed.push([0, ey - 26, 175, ey + 26]);
    else if (ex >= rw - 1) placed.push([rw - 175, ey - 26, rw, ey + 26]);
    else placed.push([ex - 85, 0, ex + 85, 52]);
  });
  closed.forEach((c) => {
    const half = (c.note.length * 5.6 + 28) / 2;
    placed.push([(c.x / 100) * rw - half, (c.y / 100) * Hpx - 16, (c.x / 100) * rw + half, (c.y / 100) * Hpx + 16]);
  });
  const hit = (r: [number, number, number, number]) =>
    r[0] < 2 || r[1] < 2 || r[2] > rw - 2 || r[3] > Hpx - 2 || placed.some((q) => r[0] < q[2] && r[2] > q[0] && r[1] < q[3] && r[3] > q[1]);

  // label the place the trip is named after first, then the busiest pins: they have the least room
  const named = (gi: number) => Number(groups[gi].idx.some((i) => stops[i].name === trip.places[0].name));
  const labelOrder = groups.map((_, i) => i).sort((a, b) => named(b) - named(a) || groups[b].idx.length - groups[a].idx.length || a - b);
  const labels = new Map<number, PreviewPin["label"]>();
  for (const gi of labelOrder) {
    const g = groups[gi];
    const s = stops[g.idx[0]];
    const extra = g.idx.length > 1 ? ` +${g.idx.length - 1}` : "";
    const px = g.x * k, py = g.y * k;
    const w = Math.max((s.nameMl.length + extra.length) * 10, (s.name.length + extra.length) * 6.4) + 22, h = 38;
    const tries: [PreviewPin["label"], [number, number, number, number]][] = [
      ["right", [px + 17, py - h / 2, px + 17 + w, py + h / 2]],
      ["left", [px - 17 - w, py - h / 2, px - 17, py + h / 2]],
      ["below", [px - w / 2, py + 17, px + w / 2, py + 17 + h]],
      ["above", [px - w / 2, py - 17 - h, px + w / 2, py - 17]],
      ["ne", [px + 6, py - 15 - h, px + 6 + w, py - 15]],
      ["nw", [px - 6 - w, py - 15 - h, px - 6, py - 15]],
      ["sw", [px - 6 - w, py + 15, px - 6, py + 15 + h]],
    ];
    labels.set(gi, null);
    for (const [side, r] of tries) {
      if (!hit(r)) { placed.push(r); labels.set(gi, side); break; }
    }
  }

  const pins: PreviewPin[] = groups.map((g, gi) => {
    const s = stops[g.idx[0]];
    const extra = g.idx.length > 1 ? ` +${g.idx.length - 1}` : "";
    const label = labels.get(gi) ?? null;
    return {
      nums: g.idx.map((i) => i + 1),
      name: s.name + extra,
      nameMl: s.nameMl + extra,
      x: (g.x / W) * 100,
      y: (g.y / H) * 100,
      label,
      t: Math.min(...g.idx.map((i) => reachTime(P([stops[i].lon, stops[i].lat])))),
    };
  });

  // off-map stops: where the line from the map centre towards them leaves the frame
  const seen = new Set<string>();
  const offMap: OffMapStop[] = stops.flatMap((s, i) => {
    if (!far.has(i) || seen.has(s.name)) return [];
    seen.add(s.name);
    const [x, y] = P([s.lon, s.lat]);
    const dx = x - W / 2, dy = y - H / 2;
    const t = Math.min(dx ? W / 2 / Math.abs(dx) : Infinity, dy ? H / 2 / Math.abs(dy) : Infinity);
    const ex = W / 2 + dx * t, ey = H / 2 + dy * t;
    const edge: OffMapStop["edge"] = ex <= 1 ? "left" : ex >= W - 1 ? "right" : ey <= 1 ? "top" : "bottom";
    const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
    return [{ n: i + 1, name: s.name, nameMl: s.nameMl, x: clamp((ex / W) * 100, 22, 78), y: clamp((ey / H) * 100, 12, 88), edge }];
  });

  return { width: W, height: H, states: outStates, legs, closed, pins, offMap, total, coastal: minY < 23.5, locator, focusBounds };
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

/* ---------- event guide map ---------- */

export type EventMap = {
  width: number;
  height: number;
  /** State outlines clipped to the frame; `home` is the one the guide is about. */
  land: { name: string; d: string; home: boolean }[];
  /** Each place's pin position, in the same order as the places given. */
  pins: { x: number; y: number }[];
};

/**
 * A flat map for an event guide: the home state lit, its neighbours dim, the sea as the background.
 * Built at build time like the route preview; only the SVG paths reach the browser.
 */
export function eventMap(bounds: [LonLat, LonLat], home: string, places: { lon: number; lat: number }[], width = 400): EventMap {
  const [[w, s], [e, n]] = bounds;
  const kx = Math.cos((((s + n) / 2) * Math.PI) / 180);
  const scale = width / ((e - w) * kx);
  const height = Math.round((n - s) * scale);
  const project = ([lon, lat]: LonLat): [number, number] => [(lon - w) * kx * scale, (n - lat) * scale];
  const box: [number, number, number, number] = [w, s, e, n];
  const r = (v: number) => Math.round(v * 10) / 10;

  const land = loadStates()
    .map((f) => {
      const polys = (f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates) as LonLat[][][];
      const d = polys
        .flatMap((poly) => poly)
        .map((ring) => clipRing(ring, box))
        .map(openRing)
        .map((ring) => simplify(ring.map(project), 0.5))
        .filter((ring) => ring.length > 2)
        .map((ring) => `M${ring.map(([x, y]) => `${r(x)} ${r(y)}`).join("L")}Z`)
        .join("");
      return { name: f.properties.ST_NM, d, home: f.properties.ST_NM === home };
    })
    .filter((st) => st.d)
    // the lit state goes last so its outline sits on top of its neighbours'
    .sort((a, b) => Number(a.home) - Number(b.home));

  const pins = places.map((p) => {
    const [x, y] = project([p.lon, p.lat]);
    return { x: r(x), y: r(y) };
  });
  return { width, height, land, pins };
}

/* ---------- flight map ---------- */

/**
 * The flight section's map: each non-stop hub and each Kerala connection as a gently bowed arc.
 * `trip` is the path the plane flies: the first origin to its hub, then on to the destination.
 */
export function flightMap(f: NonNullable<Trip["flights"]>) {
  const m = eventMap(f.bounds, "Kerala", [f.to, ...f.hubs, ...f.origins]);
  const [to, ...rest] = m.pins;
  const hubPins = rest.slice(0, f.hubs.length), originPins = rest.slice(f.hubs.length);
  type P = { x: number; y: number };
  const curve = (a: P, b: P) => {
    // bow every arc upwards by a tenth of its length
    const len = Math.hypot(b.x - a.x, b.y - a.y);
    return `Q${((a.x + b.x) / 2).toFixed(1)},${((a.y + b.y) / 2 - len * 0.1).toFixed(1)} ${b.x},${b.y}`;
  };
  const arc = (a: P, b: P) => `M${a.x},${a.y} ${curve(a, b)}`;
  const hubOf = (code: string) => {
    const i = f.hubs.findIndex((h) => h.code === code);
    if (i < 0) throw new Error(`flights: no hub with code ${code}`);
    return hubPins[i];
  };
  const firstHub = hubOf(f.origins[0].via);
  return {
    width: m.width,
    height: m.height,
    land: m.land,
    to,
    hubs: hubPins.map((p) => ({ ...p, d: arc(p, to) })),
    origins: originPins.map((p, i) => ({ ...p, d: arc(p, hubOf(f.origins[i].via)) })),
    via: arc(firstHub, to),
    trip: `${arc(originPins[0], firstHub)} ${curve(firstHub, to)}`,
  };
}
