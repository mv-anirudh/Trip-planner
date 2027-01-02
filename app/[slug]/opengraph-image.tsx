import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { publishedTrips, getTrip } from "@/lib/trips";
import { forestRidge, ridgePath, teaRows, snowRange, rnd } from "@/components/scenery/shapes";
import { andamanShapes, sunBands } from "@/components/scenery/shapes/andaman";
import { bhutanShapes, nestShapes } from "@/components/scenery/shapes/bhutan";
import { coorgShapes } from "@/components/scenery/shapes/coorg";
import { dalShapes } from "@/components/scenery/shapes/dal";
import { desertShapes, fortShapes } from "@/components/scenery/shapes/desert";
import { himalShapes } from "@/components/scenery/shapes/himal";
import { lakshadweepShapes } from "@/components/scenery/shapes/lakshadweep";
import { meghalayaShapes, rootBridgeShapes } from "@/components/scenery/shapes/meghalaya";
import { nilgiriShapes } from "@/components/scenery/shapes/nilgiri";
import { pahalgamShapes } from "@/components/scenery/shapes/pahalgam";
import { radhanagarShapes } from "@/components/scenery/shapes/radhanagar";
import { churchShapes, dhanushkodiShapes, pillarShapes } from "@/components/scenery/shapes/dhanushkodi";
import { gaviBusShapes, gaviShapes } from "@/components/scenery/shapes/gavi";
import { gokarnaShapes, templeShapes } from "@/components/scenery/shapes/gokarna";
import { monasteryShapes, tawangShapes } from "@/components/scenery/shapes/tawang";
import { summitShapes } from "@/components/scenery/shapes/summit";
import { valleyShapes } from "@/components/scenery/shapes/valley";
import { valparaiShapes } from "@/components/scenery/shapes/valparai";

export const alt = "Trip plan from Kuttante Koode";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return publishedTrips().map((t) => ({ slug: t.slug }));
}

// Link previews use the English title: the image renderer can't shape Malayalam letters correctly.
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const trip = getTrip(slug)!;
  const [font, logo] = await Promise.all([
    readFile(path.join(process.cwd(), "assets/fonts/NotoSans-Bold.ttf")),
    readFile(path.join(process.cwd(), "public/logo.png")),
  ]);
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;
  const light = trip.scene !== "tea";
  const ink = light ? "#fffaee" : "#1d1b18";

  const pine = () => {
    const far = snowRange({ y: 470, amp: 170, seed: 31, n: 5, cap: 0.55, bottom: 630 });
    const back = forestRidge({ y: 530, amp: 34, seed: 37, trees: 22, hMin: 40, hMax: 64, bottom: 630 });
    const front = forestRidge({ y: 590, amp: 26, seed: 43, trees: 14, hMin: 70, hMax: 110, bottom: 630 });
    return [
      { d: far.d, fill: "#5f8790" }, ...far.caps.map((d) => ({ d, fill: "#eef5f6" })),
      { d: back.ridge, fill: "#2c5a50" }, ...back.trees.map((t) => ({ d: t.d, fill: "#2c5a50" })),
      { d: front.ridge, fill: "#173d34" }, ...front.trees.flatMap((t) => [{ d: t.d, fill: "#173d34" }, ...t.caps.map((d) => ({ d, fill: "#eaf3f2" }))]),
      { d: "M-60 612 C300 598 700 622 1260 606 L1260 630 L-60 630Z", fill: "#4f93ad" },
    ];
  };
  const valley = () => {
    // drawn in the hero's space; the <g> below lowers it so the peaks sit under the title
    const v = valleyShapes(630);
    return [
      { d: v.far.d, fill: "#86689a" }, ...v.far.caps.map((d) => ({ d, fill: "#f6eaf1" })),
      { d: v.left.d, fill: "#4c3564" }, { d: v.right.d, fill: "#4c3564" },
      ...[...v.left.trees, ...v.right.trees].flatMap((t) => [{ d: t.d, fill: "#4c3564" }, ...t.caps.map((d) => ({ d, fill: "#efe4ef" }))]),
      { d: v.river, fill: "#5cc0bd" },
      { d: v.bankL, fill: "#2b1d3d" }, { d: v.bankR, fill: "#2b1d3d" }, { d: v.snowL, fill: "#f1e8f0" },
    ];
  };
  const himal = () => {
    // drawn in the hero's space; the <g> below lowers it so the peaks sit under the title
    const h = himalShapes(630);
    return [
      { d: h.far.d, fill: "#8f7fb4" }, ...h.far.caps.map((d) => ({ d, fill: "#fbe9ea" })),
      { d: h.fish, fill: "#6a5a98" }, ...h.fishCaps.map((d) => ({ d, fill: "#fff4f0" })),
      { d: h.hills, fill: "#2f5d58" }, { d: h.lake, fill: "#58a6bd" }, { d: h.bank, fill: "#2b3f3b" },
    ];
  };
  const dal = () => {
    // drawn in the hero's space; the <g> below lowers it so the peaks sit under the title
    const k = dalShapes(630);
    return [
      { d: k.far.d, fill: "#4f6d9e" }, ...k.far.caps.map((d) => ({ d, fill: "#eef4ff" })),
      { d: k.slope, fill: "#e4edf8" }, { d: k.slopeShade, fill: "#cddbee" },
      ...k.pines.map((d) => ({ d, fill: "#2b4566" })),
      { d: k.hills, fill: "#23395c" }, { d: k.lake, fill: "#30598a" }, { d: k.bank, fill: "#eef4fb" },
    ];
  };
  const nilgiri = () => {
    // drawn in the hero's space; the <g> below lowers it so the hills sit under the title
    const k = nilgiriShapes(630);
    return [
      { d: k.far, fill: "#8fbfae" }, { d: k.mid, fill: "#5fa08a" }, { d: k.hill, fill: "#2f7c5e" },
      { d: k.road, fill: "none", stroke: "#e9d9ae", width: 8 },
      { d: k.pines.ridge, fill: "#1d5a45" }, ...k.pines.trees.map((t) => ({ d: t.d, fill: "#1d5a45" })),
      { d: k.lake, fill: "#2f9e8c" }, { d: k.bank, fill: "#17603f" },
    ];
  };
  const andaman = () => {
    // drawn in the hero's space; the <g> below lowers it so the karsts sit under the title
    const k = andamanShapes(630);
    return [
      { d: "M533,398a112,112 0 1,0 224,0a112,112 0 1,0 -224,0Z", fill: "#ffdc85" },
      ...sunBands(645, 398, 112).map((d) => ({ d, fill: "#f08a52" })),
      { d: k.karstFar, fill: "#7d3566" }, { d: k.karstNear, fill: "#55235a" }, { d: k.shore, fill: "#35164a" },
      // Wat Arun's central prang
      { d: "M268,442 L286,412 H298 L310,370 H317 L326,322 H331 L338,268 H343 L347,216 H349 V192 H351 V216 H353 L357,268 H362 L369,322 H374 L383,370 H390 L402,412 H414 L432,442Z", fill: "#35164a" },
      { d: k.sea, fill: "#1f8a92" }, { d: k.reflection, fill: "none", stroke: "#ffdc85", width: 6 }, { d: k.swell, fill: "#146a78" },
    ];
  };
  const summit = () => {
    // drawn in the hero's space; the <g> below lowers it so the peak sits under the title
    const k = summitShapes(630);
    return [
      { d: k.far.d, fill: "#4a5c9e" }, ...k.far.caps.map((d) => ({ d, fill: "#dbe4fb" })),
      { d: k.peak, fill: "#eef3fc" }, { d: k.shade, fill: "#c3d0ec" },
      { d: k.trail, fill: "none", stroke: "#f2a33a", width: 6 },
      { d: "M598,215 V176 L632,185 L602,194 V215Z", fill: "#e2452f" },
      ...[k.left, k.right].flatMap((f) => [{ d: f.ridge, fill: "#1b2a5c" }, ...f.trees.map((t) => ({ d: t.d, fill: "#1b2a5c" }))]),
      { d: k.ground, fill: "#dfe8f8" },
    ];
  };
  const desert = () => {
    // the fort and the sun stand to the right, clear of the title
    const k = desertShapes(630), f = fortShapes();
    const fort = "translate(950 506) scale(0.8)";
    return [
      { d: "M860,350 a90,90 0 1 0 180,0 a90,90 0 1 0 -180,0Z", fill: "#ffdc85" },
      { d: k.far, fill: "#e0705c" },
      { d: f.hill, fill: "#6a2330", t: fort }, { d: f.palace, fill: "#8c3338", t: fort }, { d: f.palaceShade, fill: "#6c2530", t: fort },
      { d: f.domes, fill: "#8c3338", t: fort }, { d: f.wall, fill: "#8c3338", t: fort }, { d: f.towers, fill: "#8c3338", t: fort }, { d: f.towerShade, fill: "#6c2530", t: fort },
      { d: f.lampDots, fill: "#ffd43b", t: fort },
      { d: k.mid, fill: "#b8503a" }, { d: k.crest, fill: "#8a3345" }, { d: k.near, fill: "#4a1d3a" },
    ];
  };
  const bhutan = () => {
    // drawn in the hero's space; the cliff stands to the right, clear of the title
    const k = bhutanShapes(630), n = nestShapes();
    const cliff = "translate(300 0)", nest = "translate(820 334)";
    return [
      { d: k.far.d, fill: "#7b83bb" }, ...k.far.caps.map((d) => ({ d, fill: "#fbe3d6" })),
      { d: k.cliff, fill: "#54486e", t: cliff }, { d: k.cliffShade, fill: "#3c3355", t: cliff },
      { d: n.ledge, fill: "#5c4a66", t: nest }, { d: n.walls, fill: "#f6eadb", t: nest }, { d: n.bands, fill: "#9c2f2a", t: nest },
      { d: n.roofs, fill: "#f0b93a", t: nest }, { d: n.roofShade, fill: "#c98a1c", t: nest },
      { d: n.finials, fill: "none", stroke: "#f0b93a", width: 3, t: nest }, { d: n.windows, fill: "#ffd43b", t: nest },
      { d: k.trail, fill: "none", stroke: "#e9d3b0", width: 4, t: cliff },
      { d: k.hills.ridge, fill: "#245f5a" }, ...k.hills.trees.map((t) => ({ d: t.d, fill: "#245f5a" })),
      { d: k.near, fill: "#123c40" },
    ];
  };
  const meghalaya = () => {
    // drawn in the hero's space; the gorge stands to the right, clear of the title
    const k = meghalayaShapes(630), b = rootBridgeShapes();
    const g = "translate(170 0)", br = "translate(744 478)";
    const blob = ([x, y, r]: [number, number, number]) => `M${x - r},${y} a${r},${r} 0 1,0 ${2 * r},0 a${r},${r} 0 1,0 ${-2 * r},0Z`;
    return [
      { d: k.far, fill: "#7fb8a6" }, { d: k.mid, fill: "#4a9a7f" },
      { d: k.wall, fill: "#1f5a50", t: g }, { d: k.wallShade, fill: "#17463f", t: g },
      ...k.lip.map((c, i) => ({ d: blob([c.x, c.y, c.r]), fill: i % 3 ? "#2f8a5f" : "#3aa56a", t: g })),
      { d: k.fall, fill: "#f4fbfb", t: g },
      ...k.fallLines.map((l) => ({ d: l.d, fill: "none", stroke: "#c9edf0", width: 4, t: g })),
      { d: k.bankL, fill: "#143d33", t: g }, { d: k.bankR, fill: "#143d33", t: g },
      { d: k.trunkL, fill: "#5a4636", t: g }, { d: k.trunkR, fill: "#5a4636", t: g },
      ...[...k.canopyL, ...k.canopyR].map((c, i) => ({ d: blob(c), fill: i % 2 ? "#2a8a52" : "#1f7a4a", t: g })),
      { d: b.ties, fill: "none", stroke: "#6b4a2f", width: 3.4, t: br },
      { d: b.lower, fill: "none", stroke: "#3f2a1b", width: 13, t: br }, { d: b.lowerTop, fill: "none", stroke: "#6b4a2f", width: 6, t: br },
      { d: b.upper, fill: "none", stroke: "#3f2a1b", width: 11, t: br }, { d: b.upperTop, fill: "none", stroke: "#6b4a2f", width: 5, t: br },
      { d: k.river, fill: "#3dbfb4" }, { d: k.bed, fill: "#2a9a95" },
    ];
  };
  const pahalgam = () => {
    // drawn in the hero's space; the <g> below lowers it so the peaks sit under the title
    const k = pahalgamShapes(630);
    const flake = (i: number) => {
      const x = rnd(651, i) * 1200, y = rnd(653, i) * 520 - 100, r = 2 + rnd(657, i) * 3;
      return `M${x - r},${y} a${r},${r} 0 1,0 ${2 * r},0 a${r},${r} 0 1,0 ${-2 * r},0Z`;
    };
    return [
      { d: k.far.d, fill: "#6d86b5" }, ...k.far.caps.map((d) => ({ d, fill: "#f4f8ff" })),
      { d: k.mid.d, fill: "#4c6390" }, ...k.mid.caps.map((d) => ({ d, fill: "#e3ecfb" })),
      { d: k.back.ridge, fill: "#2c4a68" }, ...k.back.trees.map((t) => ({ d: t.d, fill: "#2c4a68" })),
      { d: k.snow, fill: "#eef4fc" },
      ...[k.left, k.right].flatMap((f) => [{ d: f.ridge, fill: "#17324a" }, ...f.trees.map((t) => ({ d: t.d, fill: "#17324a" }))]),
      { d: k.river, fill: "#3f8fb8" }, { d: k.bank, fill: "#fbfdff" },
      { d: Array.from({ length: 70 }, (_, i) => flake(i)).join(" "), fill: "#ffffff" },
    ];
  };
  const lakshadweep = () => {
    // drawn in the hero's space; the <g> below lowers it so the sea sits under the title
    const k = lakshadweepShapes(630);
    const palm = (x: number, y: number, h: number, lean: number) => {
      const x1 = x + 16 * lean, y1 = y - h;
      const frond = (deg: number, len: number) => {
        const a = (deg * Math.PI) / 180, c = Math.cos(a) * lean, s = Math.sin(a);
        return `M${x1},${y1} Q${x1 + len * 0.55 * c},${y1 + len * 0.55 * s - len * 0.2} ${x1 + len * c},${y1 + len * s + len * 0.34} Q${x1 + len * 0.55 * c},${y1 + len * 0.55 * s - len * 0.2 + 11} ${x1},${y1 + 5}Z`;
      };
      return [
        { d: `M${x},${y} C${x + 6 * lean},${y - h * 0.35} ${x - 4 * lean},${y - h * 0.7} ${x1},${y1}`, fill: "none", stroke: "#6b4a2e", width: 7 },
        { d: [-165, -135, -105, -75, -45, -15, 12].map((deg, i) => frond(deg, 62 + (i % 3) * 8)).join(" "), fill: "#1f7a4d" },
      ];
    };
    return [
      { d: "M454,392a46,46 0 1,0 92,0a46,46 0 1,0 -92,0Z", fill: "#fff3c4" },
      { d: k.sea, fill: "#1f95ad" }, { d: k.glint, fill: "none", stroke: "#ffe1a8", width: 6 },
      // the passenger ship on the horizon
      { d: "M414,396 H530 L541,396 Q537,408 523,410 H424 Q416,407 414,396Z", fill: "#1d4f86" },
      { d: "M424,396 V385 H504 V396Z", fill: "#fffaee" }, { d: "M460,385 V376 H494 V385Z", fill: "#f4f1e8" }, { d: "M438,385 V372 H449 V385Z", fill: "#e2452f" },
      { d: k.lagoon, fill: "#46cfc4" }, { d: k.coral, fill: "#1f9d98" }, { d: k.reef, fill: "none", stroke: "#ffffff", width: 5 },
      { d: k.shallows, fill: "#a6f0de" }, { d: k.islet, fill: "#f6e6bf" },
      ...palm(584, 502, 150, -1), ...palm(662, 504, 124, 1), ...palm(738, 506, 150, -1), ...palm(802, 514, 98, 1),
      { d: "M398,556 H532 Q542,556 548,548 L552,552 Q546,566 526,570 H412 Q398,568 398,556Z", fill: "#fffaee" },
      { d: "M392,540 Q432,530 472,540 V545 Q432,538 392,545Z", fill: "#ffd43b" },
      { d: k.swell, fill: "#128aa3" },
    ];
  };
  const radhanagar = () => {
    // the hero's scene, moved right so the ship and headland clear the title
    const k = radhanagarShapes(630);
    const at = "translate(170 0)";
    const tree = (x: number, y: number, h: number) => [
      { d: `M${x - 13},${y} Q${x - 5},${y - 14} ${x - 3},${y - h} H${x + 4} Q${x + 7},${y - 14} ${x + 16},${y}Z`, fill: "#8a6a4c", t: at },
      { d: `M${x - 62},${y - h + 30} a22,22 0 0 1 8,-40 a30,30 0 0 1 46,-26 a32,32 0 0 1 52,16 a24,24 0 0 1 22,44 q-30,14 -58,6 q-36,14 -70,0Z`, fill: "#12573c", t: at },
      { d: `M${x - 46},${y - h + 10} a18,18 0 0 1 10,-26 a24,24 0 0 1 38,-14 a26,26 0 0 1 38,14 a16,16 0 0 1 10,24 q-24,-10 -46,0 q-26,-10 -50,2Z`, fill: "#2c8a55", t: at },
    ];
    const ship = "translate(700 458) scale(0.52)";
    return [
      { d: k.farIsles, fill: "#4f9aa0" }, { d: k.sea, fill: "#1679ad" },
      { d: k.headBack, fill: "#1e7a52", t: at }, { d: k.headFront, fill: "#165e3f", t: at }, { d: k.headSand, fill: "#fbeecb", t: at },
      { d: k.bay, fill: "#2fbcc4" }, { d: k.coral, fill: "#1b929c" },
      { d: "M-150,-40 H158 Q148,-10 122,2 H-136 Q-148,-4 -150,-40Z M-134,-40 V-62 H92 L108,-40Z M-112,-62 V-82 H78 L88,-62Z M26,-82 V-100 H70 L78,-82Z", fill: "#fffaee", t: ship },
      { d: "M-150,-20 H151 Q142,-6 122,2 H-136 Q-147,-2 -150,-20Z M-74,-82 L-68,-114 H-38 L-34,-82Z", fill: "#1c4fa3", t: ship },
      { d: k.shallows, fill: "#93e6da" }, { d: k.beach, fill: "#fbeecb" }, { d: k.foam, fill: "none", stroke: "#ffffff", width: 8 }, { d: k.dune, fill: "#f1dba6" },
      ...tree(716, 596, 196), ...tree(806, 588, 236), ...tree(900, 594, 184),
    ];
  };
  const valparai = () => {
    // the hero's scene, moved right so the falls clear the title
    const k = valparaiShapes(630), at = "translate(210 0)";
    return [
      { d: k.far, fill: "#7fb7ad" }, { d: k.mid, fill: "#4f9484" }, { d: k.hill, fill: "#2f7c5e", t: at },
      { d: k.road, fill: "none", stroke: "#e9d9ae", width: 8, t: at },
      { d: k.cliff, fill: "#2b4f47", t: at }, { d: k.cliffShade, fill: "#1f3d38", t: at },
      ...k.trees.map((c, i) => ({ d: `M${c.x - c.r},${c.y}a${c.r},${c.r} 0 1,0 ${2 * c.r},0a${c.r},${c.r} 0 1,0 ${-2 * c.r},0Z`, fill: i % 3 ? "#1d6b45" : "#2a8a52", t: at })),
      ...k.falls.map((d) => ({ d, fill: "#f4fbfb", t: at })),
      { d: k.pool, fill: "#3fa9a6" },
    ];
  };
  const coorg = () => {
    // the hero's sunrise, with the viewpoint hill moved right of the title
    const k = coorgShapes(630), at = "translate(220 0)", disc = (r: number) => `M${800 - r},290a${r},${r} 0 1,0 ${2 * r},0a${r},${r} 0 1,0 ${-2 * r},0Z`;
    return [
      { d: disc(104), fill: "#ffcf86" }, { d: disc(66), fill: "#fff3b0" },
      { d: k.far, fill: "#b9614c" }, { d: k.cloudsFar, fill: "#ffdcb8" }, { d: k.sea(408), fill: "#ffdcb8" },
      { d: k.mid, fill: "#8d4a45" }, { d: k.cloudsMid, fill: "#ffead2" }, { d: k.sea(468), fill: "#ffead2" },
      { d: k.hill, fill: "#6f8f3f", t: at }, { d: k.hillShade, fill: "#4d7a3e", t: at },
      { d: k.track, fill: "none", stroke: "#a8683f", width: 8, t: at },
      { d: k.cloudsNear, fill: "#fff6e8" }, { d: k.sea(546), fill: "#fff6e8" },
    ];
  };
  const tawang = () => {
    // the hero's evening, with the monastery's ridge moved right of the title
    const k = tawangShapes(630), at = "translate(230 0)", up = "translate(832 384)", low = "translate(0 95)";
    return [
      { d: k.far.d, fill: "#6a6394", t: low }, ...k.far.caps.map((d) => ({ d, fill: "#ffe4d6", t: low })),
      { d: k.mid.d, fill: "#4b4a7c" }, ...k.mid.caps.map((d) => ({ d, fill: "#dcd9f0" })),
      { d: "M-60,630 V500 H200 V630Z", fill: "#e6e9f8" }, { d: k.ridge, fill: "#e6e9f8", t: at }, { d: k.ridgeShade, fill: "#c3c8e6", t: at },
      ...monasteryShapes().flatMap((r) => [
        { d: r.walls, fill: "#f7ead8", t: up }, { d: r.shade, fill: "#d3b9bd", t: up }, { d: r.bands, fill: "#8f2b2c", t: up }, { d: r.roofs, fill: "#e9a92f", t: up },
        { d: r.snow, fill: "#fbfdff", t: up }, { d: r.dark, fill: "#4a3350", t: up }, { d: r.lit, fill: "#ff9f2e", t: up },
      ]),
      { d: k.field, fill: "#f3f5fd" },
    ];
  };
  const dhanushkodi = () => {
    // the hero's road, moved right so the pillar and the church clear the title
    const k = dhanushkodiShapes(630), at = "translate(270 0)", church = "translate(980 538)", pillar = "translate(870 453)";
    return [
      { d: k.sea, fill: "#11708f" }, { d: k.piers, fill: "#d9c7a4", t: at }, { d: k.deck, fill: "#f3e6c8", t: at },
      { d: k.girder, fill: "none", stroke: "#5c7480", width: 3, t: at }, { d: k.towers, fill: "#5c7480", t: at },
      { d: k.seaNear, fill: "#168fa6" }, { d: k.shallows, fill: "#5cc9c4", t: at }, { d: k.foam, fill: "#ffffff", t: at }, { d: k.sand, fill: "#f4dca8", t: at },
      { d: k.circle, fill: "#4c5563", t: at }, { d: k.road, fill: "#4c5563", t: at }, { d: k.dashes, fill: "#ffd43b", t: at },
      { d: pillarShapes.steps, fill: "#e8d3a6", t: pillar }, { d: pillarShapes.shaft, fill: "#fff6e2", t: pillar }, { d: pillarShapes.shade, fill: "#dcc08f", t: pillar }, { d: pillarShapes.capital, fill: "#d99a35", t: pillar },
      { d: churchShapes.side, fill: "#8c6a57", t: church }, { d: churchShapes.front, fill: "#c79a78", t: church }, { d: churchShapes.frontShade, fill: "#a87c60", t: church }, { d: churchShapes.openings, fill: "#4d3a37", t: church }, { d: churchShapes.rubble, fill: "#a87c60", t: church },
    ];
  };
  const gokarna = () => {
    const k = gokarnaShapes(630), at = "translate(330 -60)", temple = "translate(1006 348)";
    const greens = ["#9dba86", "#8fb276", "#82aa66", "#82aa66", "#74a05a", "#659650"], heads = [0, 1, -1, 2, 3, -1];
    return [
      { d: "M1056,262 a42,42 0 1,0 84,0 a42,42 0 1,0 -84,0Z", fill: "#fff3c9" },
      { d: k.sea, fill: "#1b7196", t: at }, { d: k.seaNear, fill: "#1f86a6", t: at },
      ...k.coves.flatMap((c, i) => {
        const h = k.heads[heads[i]];
        return [
          { d: c.shallows, fill: "#57c2bd", t: at }, { d: c.foam, fill: "#ffffff", t: at }, { d: c.sand, fill: "#f6dba6", t: at }, { d: c.grove, fill: greens[i], t: at },
          ...(i === 0 ? [{ d: templeShapes.tower, fill: "#fffaee", t: temple }, { d: templeShapes.dome, fill: "#f2a33a", t: temple }, { d: templeShapes.flag, fill: "#e2452f", t: temple }] : []),
          ...(i === 2 ? [{ d: k.omRock, fill: "#8f4630", t: at }] : []),
          ...(h ? [{ d: h.hill, fill: h.green, t: at }, { d: h.cliff, fill: h.red, t: at }, { d: h.rocks, fill: h.red, t: at }] : []),
        ];
      }),
    ];
  };
  const gavi = () => {
    // the hero's dam, moved right of the title
    const k = gaviShapes(630), at = "translate(250 0)";
    return [
      { d: "M954,300a66,66 0 1,0 132,0a66,66 0 1,0 -132,0Z", fill: "#ecd08f" }, { d: "M976,300a44,44 0 1,0 88,0a44,44 0 1,0 -88,0Z", fill: "#fff6cf" },
      { d: k.far, fill: "#6fa08a" }, { d: k.mid, fill: "#3f7f67" }, { d: k.water, fill: "#63b4bf" },
      { d: k.dam, fill: "#e6dcc2", t: at }, { d: k.damShade, fill: "#cdbf9f", t: at },
      ...gaviBusShapes.map((l) => ({ ...l, t: "translate(854 473)" })),
      { d: k.posts, fill: "none", stroke: "#fffaee", width: 3.5, t: at }, { d: k.rail, fill: "none", stroke: "#fffaee", width: 3, t: at }, { d: k.deck, fill: "#fff6e0", t: at },
      { d: k.left, fill: "#1b5f42", t: at }, { d: k.right, fill: "#1b5f42", t: at },
      ...[k.leftTrees, k.rightTrees].flatMap((c) => [{ d: c.base, fill: "#1b5f42", t: at }, { d: c.mid, fill: "#237349", t: at }, { d: c.lit, fill: "#4b9a55", t: at }]),
    ];
  };
  const layers: { d: string; fill: string; stroke?: string; width?: number; t?: string }[] =
    trip.scene === "gavi"
      ? gavi()
      : trip.scene === "gokarna"
      ? gokarna()
      : trip.scene === "dhanushkodi"
      ? dhanushkodi()
      : trip.scene === "tawang"
      ? tawang()
      : trip.scene === "coorg"
      ? coorg()
      : trip.scene === "valparai"
      ? valparai()
      : trip.scene === "radhanagar"
      ? radhanagar()
      : trip.scene === "lakshadweep"
      ? lakshadweep()
      : trip.scene === "pahalgam"
      ? pahalgam()
      : trip.scene === "meghalaya"
      ? meghalaya()
      : trip.scene === "bhutan"
      ? bhutan()
      : trip.scene === "desert"
      ? desert()
      : trip.scene === "summit"
      ? summit()
      : trip.scene === "andaman"
      ? andaman()
      : trip.scene === "nilgiri"
      ? nilgiri()
      : trip.scene === "dal"
      ? dal()
      : trip.scene === "himal"
      ? himal()
      : trip.scene === "valley"
      ? valley()
      : trip.scene === "pine"
      ? pine()
      : trip.scene === "snow"
      ? (() => {
          const far = snowRange({ y: 470, amp: 200, seed: 4, n: 5, cap: 0.5, bottom: 630 });
          const mid = snowRange({ y: 560, amp: 140, seed: 7, n: 6, cap: 0.42, bottom: 630 });
          return [
            { d: far.d, fill: "#5b6f93" }, ...far.caps.map((d) => ({ d, fill: "#eaf2ff" })),
            { d: mid.d, fill: "#41557b" }, ...mid.caps.map((d) => ({ d, fill: "#dbe8fa" })),
            { d: ridgePath({ y: 610, amp: 20, seed: 21, bottom: 630 }), fill: "#eef4fb" },
          ];
        })()
      : [
          { d: ridgePath({ y: 470, amp: 50, seed: 61, bumps: 3, bottom: 630 }), fill: "#c98879" },
          { d: ridgePath({ y: 520, amp: 50, seed: 12, bumps: 3, bottom: 630 }), fill: "#3f7c64" },
          ...teaRows({ y: 560, rows: 3, seed: 5, gap: 28 }).map((r) => ({ d: r.d, fill: r.dark ? "#17603f" : "#1e7a52" })),
        ];

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: `linear-gradient(180deg, ${trip.heroGradient[0]}, ${trip.heroGradient[1]})`, fontFamily: "Noto Sans" }}>
        <svg width="1200" height="630" viewBox="0 0 1200 630" style={{ position: "absolute", left: 0, top: 0 }}>
          {/* Thailand draws its own setting sun */}
          {trip.scene !== "andaman" && trip.scene !== "desert" && trip.scene !== "lakshadweep" && trip.scene !== "radhanagar" && trip.scene !== "valparai" && trip.scene !== "coorg" && trip.scene !== "tawang" && trip.scene !== "dhanushkodi" && trip.scene !== "gokarna" && trip.scene !== "gavi" && <circle cx={trip.scene === "meghalaya" ? 760 : trip.scene === "bhutan" ? 780 : trip.scene === "summit" ? 1060 : 930} cy={trip.scene === "meghalaya" ? 280 : trip.scene === "bhutan" ? 300 : trip.scene === "summit" ? 120 : light ? 170 : 380} r={trip.scene === "meghalaya" ? 52 : trip.scene === "bhutan" ? 64 : light ? 46 : 84} fill={trip.scene === "meghalaya" ? "#fff6d6" : trip.scene === "bhutan" ? "#ffe3a3" : light ? "#f3f6ff" : "#fff3b0"} />}
          <g transform={trip.scene === "valley" ? "translate(0 150)" : trip.scene === "himal" || trip.scene === "dal" || trip.scene === "nilgiri" || trip.scene === "andaman" || trip.scene === "summit" || trip.scene === "bhutan" || trip.scene === "meghalaya" || trip.scene === "pahalgam" || trip.scene === "lakshadweep" || trip.scene === "radhanagar" ? "translate(0 110)" : trip.scene === "valparai" || trip.scene === "coorg" || trip.scene === "tawang" || trip.scene === "dhanushkodi" || trip.scene === "gokarna" || trip.scene === "gavi" ? "translate(0 60)" : trip.scene === "desert" ? "translate(0 40)" : undefined}>
            {layers.map((l, i) => (
              <g key={i} transform={l.t}>
                <path d={l.d} fill={l.fill} stroke={l.stroke} strokeWidth={l.width} strokeLinecap="round" />
              </g>
            ))}
          </g>
        </svg>
        <div style={{ display: "flex", flexDirection: "column", padding: "56px 64px", color: ink, width: "100%" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ display: "flex", width: 76, height: 76, borderRadius: 999, background: "#f7eed6", alignItems: "center", justifyContent: "center" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={logoSrc} width={64} height={61} alt="" />
            </div>
            <span style={{ fontSize: 30 }}>Kuttante Koode</span>
          </div>
          <div style={{ display: "flex", fontSize: 84, lineHeight: 1, marginTop: 40, maxWidth: 900, textTransform: "uppercase", letterSpacing: -1 }}>{trip.title}</div>
          <div style={{ display: "flex", marginTop: 28 }}>
            <span style={{ fontSize: 34, background: "#1d1b18", color: "#ffd43b", padding: "8px 24px", borderRadius: 999, transform: "rotate(-2deg)" }}>{trip.tagline}</span>
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Noto Sans", data: font, weight: 700, style: "normal" }] },
  );
}
