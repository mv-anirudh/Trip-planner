// Turn a Reels map JSON (from the kuttante-koode-reels map builder) into
// GeoJSON route legs for a trip file. Coordinates in the Reels JSON are
// [lat, lon] arrays; GeoJSON wants [lon, lat].
//
// Usage:
//   node scripts/reels-map-to-geojson.mjs <map.json> <leg:mode[:approx]> ...
// Example:
//   node scripts/reels-map-to-geojson.mjs kolumap.json drive1:car jeep:jeep:approx walk:walk:approx drive2:car:approx
// Prints a GeoJSON FeatureCollection to paste into route.lineGeoJSON.
import { readFileSync } from "node:fs";

const [file, ...legs] = process.argv.slice(2);
if (!file || legs.length === 0) {
  console.error("usage: node scripts/reels-map-to-geojson.mjs <map.json> <leg:mode[:approx]> ...");
  process.exit(1);
}
const map = JSON.parse(readFileSync(file, "utf8"));

// Douglas-Peucker on lon/lat, tolerance in degrees (~0.0006° ≈ 65 m).
function simplify(pts, tol) {
  if (pts.length < 3) return pts;
  const keep = new Uint8Array(pts.length);
  keep[0] = keep[pts.length - 1] = 1;
  const stack = [[0, pts.length - 1]];
  while (stack.length) {
    const [a, b] = stack.pop();
    const [ax, ay] = pts[a], [bx, by] = pts[b];
    const dx = bx - ax, dy = by - ay, len = Math.hypot(dx, dy) || 1e-12;
    let best = -1, idx = -1;
    for (let i = a + 1; i < b; i++) {
      const d = Math.abs(dy * pts[i][0] - dx * pts[i][1] + bx * ay - by * ax) / len;
      if (d > best) { best = d; idx = i; }
    }
    if (best > tol) { keep[idx] = 1; stack.push([a, idx], [idx, b]); }
  }
  return pts.filter((_, i) => keep[i]);
}

const r5 = (n) => Math.round(n * 1e5) / 1e5;
const features = legs.map((spec) => {
  const [key, mode, approx] = spec.split(":");
  const raw = map[key];
  if (!Array.isArray(raw)) throw new Error(`no leg "${key}" in ${file}`);
  const coords = simplify(raw.map(([lat, lon]) => [lon, lat]), 0.0006).map(([x, y]) => [r5(x), r5(y)]);
  return { type: "Feature", properties: { mode, approx: approx === "approx" }, geometry: { type: "LineString", coordinates: coords } };
});
process.stdout.write(JSON.stringify({ type: "FeatureCollection", features }));
