// Cuts the countries a trip abroad needs out of Natural Earth's 1:10m countries (public domain),
// in the same shape as data/india-states.geojson so the route preview can draw them.
//
//   node scripts/neighbour-countries.mjs path/to/ne_10m_admin_0_countries.geojson
import { readFileSync, writeFileSync } from "node:fs";

const WANT = ["Bhutan", "Thailand", "Myanmar", "Laos", "Cambodia", "Malaysia", "Vietnam"];
const BOX = [88, 1, 110, 29]; // west, south, east, north
const TOL = 0.006; // degrees, about 650 m

function simplify(pts, tol) {
  if (pts.length < 6) return pts;
  const keep = new Uint8Array(pts.length);
  keep[0] = keep[pts.length - 1] = 1;
  const stack = [[0, pts.length - 1]];
  while (stack.length) {
    const [a, b] = stack.pop();
    const [ax, ay] = pts[a], [bx, by] = pts[b];
    const dx = bx - ax, dy = by - ay, len = Math.hypot(dx, dy);
    let best = -1, idx = -1;
    for (let i = a + 1; i < b; i++) {
      // a closed ring starts and ends on the same point: measure from that point instead of a line
      const d = len < 1e-9 ? Math.hypot(pts[i][0] - ax, pts[i][1] - ay) : Math.abs(dy * pts[i][0] - dx * pts[i][1] + bx * ay - by * ax) / len;
      if (d > best) { best = d; idx = i; }
    }
    if (best > tol) { keep[idx] = 1; stack.push([a, idx], [idx, b]); }
  }
  return pts.filter((_, i) => keep[i]);
}

const world = JSON.parse(readFileSync(process.argv[2], "utf8"));
// Rings are written open (no repeated closing point): the preview's simplifier needs distinct end points.
const features = world.features
  .filter((f) => WANT.includes(f.properties.ADMIN))
  .map((f) => {
    const polys = f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates;
    const kept = polys
      .map((p) => p[0])
      .filter((ring) => ring.some(([x, y]) => x >= BOX[0] && x <= BOX[2] && y >= BOX[1] && y <= BOX[3]))
      .map((ring) => [simplify(ring, TOL).slice(0, -1).map(([x, y]) => [+x.toFixed(3), +y.toFixed(3)])])
      .filter(([ring]) => ring.length >= 4);
    return { type: "Feature", properties: { ST_NM: f.properties.ADMIN }, geometry: { type: "MultiPolygon", coordinates: kept } };
  });

writeFileSync("data/countries.geojson", JSON.stringify({ type: "FeatureCollection", features }));
console.log(features.map((f) => `${f.properties.ST_NM}: ${f.geometry.coordinates.length}`).join(", "));
