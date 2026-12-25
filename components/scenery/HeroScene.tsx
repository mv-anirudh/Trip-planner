import type { CSSProperties, ReactNode } from "react";
import { Homestay } from "./Homestay";
import { Dhoni, Stupa } from "./Stupa";
import { Gondola, Houseboat, Shikara } from "./Dal";
import { GhatCar, PedalSwan } from "./Nilgiri";
import { Longtail, Plane, SunsetSun, WatArun } from "./Andaman";
import { FlagLine, FlagPole, Pilgrims, TigersNest } from "./Bhutan";
import { Camel, CampHut, Campfire, JaisalmerFort, Khejri } from "./Desert";
import { Headlamps, SummitFlag, Tent } from "./Summit";
import { DawkiBoat, FallMist, FallStreaks, Fern, Rain, RootBridge, Walkers } from "./Meghalaya";
import { LagoonBoat, Palm, PassengerShip } from "./Lakshadweep";
import { IslandShip, RainTree } from "./Radhanagar";
import { RiderBike } from "./Valparai";
import { Boulder, Current, Flurry, UnionTaxi } from "./Pahalgam";
import { valparaiShapes, radhanagarShapes, lakshadweepShapes, pahalgamShapes, andamanShapes, bhutanShapes, cloudPath, meghalayaShapes, desertShapes, dalShapes, nilgiriShapes, forestRidge, ridgePath, rnd, snowRange, teaRows, valleyShapes, himalShapes, summitShapes } from "./shapes";

/**
 * Layered flat scenery behind a hero. Each layer is its own SVG so it can
 * parallax on its own compositor layer. All layers share one viewBox and are
 * bottom-anchored, so they line up at any width.
 */
const VB = "0 0 1200 600";

function Layer({ depth, d = 0, children, className = "" }: { depth: number; d?: number; children: ReactNode; className?: string }) {
  return (
    <div className="parallax absolute inset-0" style={{ "--parallax": `${depth * 110}px` } as CSSProperties} aria-hidden="true">
      <svg viewBox={VB} preserveAspectRatio="xMidYMax slice" className={`hero-ridge absolute inset-0 h-full w-full ${className}`} style={{ "--d": d } as CSSProperties}>
        {children}
      </svg>
    </div>
  );
}

export function HeroScene({ scene }: { scene: "tea" | "snow" | "pine" | "valley" | "himal" | "dal" | "nilgiri" | "andaman" | "summit" | "desert" | "bhutan" | "meghalaya" | "pahalgam" | "lakshadweep" | "radhanagar" | "valparai" | "home" }) {
  if (scene === "valparai") return <ValparaiScene />;
  if (scene === "radhanagar") return <RadhanagarScene />;
  if (scene === "lakshadweep") return <LakshadweepScene />;
  if (scene === "pahalgam") return <PahalgamScene />;
  if (scene === "meghalaya") return <MeghalayaScene />;
  if (scene === "bhutan") return <BhutanScene />;
  if (scene === "desert") return <DesertScene />;
  if (scene === "summit") return <SummitScene />;
  if (scene === "andaman") return <AndamanScene />;
  if (scene === "nilgiri") return <NilgiriScene />;
  if (scene === "dal") return <DalScene />;
  if (scene === "himal") return <HimalScene />;
  if (scene === "valley") return <ValleyScene />;
  if (scene === "snow") return <SnowScene />;
  if (scene === "pine") return <PineScene />;
  if (scene === "home") return <HomeScene />;
  return <TeaScene />;
}

function Sun({ cx, cy, r, core, halo }: { cx: number; cy: number; r: number; core: string; halo: string }) {
  return (
    <div className="parallax absolute inset-0" style={{ "--parallax": "70px" } as CSSProperties} aria-hidden="true">
      <svg viewBox={VB} preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full overflow-visible">
        <g className="hero-sun" style={{ transformBox: "fill-box", transformOrigin: "center" }}>
          <circle className="halo" cx={cx} cy={cy} r={r * 2.1} fill={halo} opacity={0.22} />
          <circle className="halo" cx={cx} cy={cy} r={r * 1.5} fill={halo} opacity={0.4} />
          <circle cx={cx} cy={cy} r={r} fill={core} />
        </g>
      </svg>
    </div>
  );
}

/** Kolukkumalai: sunrise over a cloud bed, Meesapulimala ahead, tea rows in front. */
function TeaScene() {
  const rows = teaRows({ y: 470, rows: 5, seed: 5, gap: 30 });
  return (
    <>
      <Sun cx={720} cy={300} r={78} core="#fff3b0" halo="#ffe27a" />
      <Layer depth={0.15} d={0}>
        <path d={ridgePath({ y: 330, amp: 50, seed: 61, bumps: 3 })} fill="#c98879" />
        {/* Meesapulimala: the tall peak in front of the sunrise */}
        <path d="M430 345 L560 205 L600 240 L640 215 L790 345Z" fill="#a8645d" />
        <path d="M560 205 L583 232 L571 229 L560 243 L548 228Z" fill="#f6d9c4" />
      </Layer>
      <Layer depth={0.3} d={1}>
        <g className="drift">
          {Array.from({ length: 13 }, (_, i) => (
            <path key={i} d={cloudPath(-160 + i * 120 + rnd(3, i) * 40, 352 + (i % 3) * 14, 0.9 + rnd(4, i) * 0.5)} fill="#fff" />
          ))}
        </g>
        <rect x="-60" y="372" width="1320" height="240" fill="#fff" />
        <g className="drift drift-slow">
          {Array.from({ length: 10 }, (_, i) => (
            <path key={"b" + i} d={cloudPath(-120 + i * 140 + rnd(6, i) * 50, 392, 0.7 + rnd(7, i) * 0.4)} fill="#fdf3ea" />
          ))}
        </g>
      </Layer>
      <Layer depth={0.55} d={2}>
        <path d={ridgePath({ y: 450, amp: 60, seed: 12, bumps: 3 })} fill="#3f7c64" />
        <path d={ridgePath({ y: 468, amp: 44, seed: 17, bumps: 5 })} fill="#2f6b55" />
      </Layer>
      <Layer depth={0.9} d={3}>
        {rows.map((r, i) => (
          <path key={i} d={r.d} fill={r.dark ? "#17603f" : "#1e7a52"} />
        ))}
      </Layer>
    </>
  );
}

/** Spiti: navy winter sky, stars, snow ranges and falling snow. */
function SnowScene() {
  const far = snowRange({ y: 360, amp: 210, seed: 4, n: 5, cap: 0.5 });
  const mid = snowRange({ y: 450, amp: 150, seed: 7, n: 6, cap: 0.42 });
  return (
    <>
      <div className="absolute inset-0" aria-hidden="true">
        <svg viewBox={VB} preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full">
          {Array.from({ length: 46 }, (_, i) => (
            <circle key={i} cx={rnd(7, i) * 1200} cy={rnd(9, i) * 260} r={1 + rnd(3, i) * 1.8} fill="#fff" opacity={0.35 + rnd(5, i) * 0.5} />
          ))}
        </svg>
      </div>
      <Sun cx={800} cy={190} r={40} core="#f3f6ff" halo="#9db8e6" />
      <Layer depth={0.2} d={0}>
        <path d={far.d} fill="#5b6f93" />
        {far.caps.map((c, i) => <path key={i} d={c} fill="#eaf2ff" />)}
      </Layer>
      <Layer depth={0.5} d={1}>
        <path d={mid.d} fill="#41557b" />
        {mid.caps.map((c, i) => <path key={i} d={c} fill="#dbe8fa" />)}
      </Layer>
      <Layer depth={0.85} d={2}>
        <path d={ridgePath({ y: 520, amp: 36, seed: 21, bumps: 3 })} fill="#eef4fb" />
        <path d={ridgePath({ y: 548, amp: 22, seed: 23, bumps: 4 })} fill="#d9e5f3" />
      </Layer>
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <svg viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" className="snowfall absolute inset-x-0 -top-full h-[200%] w-full">
          {Array.from({ length: 70 }, (_, i) => (
            <circle key={i} cx={rnd(11, i) * 1200} cy={rnd(13, i) * 600} r={1.6 + rnd(17, i) * 3} fill="#fff" opacity={0.75} />
          ))}
        </svg>
      </div>
    </>
  );
}

/**
 * Jibhi: a winter evening. Snow on the Shoja ridges, a deodar forest, a waterfall,
 * a kath-kuni homestay with its windows lit, the river in front and a light snowfall.
 */
function PineScene() {
  const far = snowRange({ y: 330, amp: 170, seed: 31, n: 5, cap: 0.55 });
  const back = forestRidge({ y: 400, amp: 46, seed: 37, trees: 22, hMin: 46, hMax: 78 });
  const front = forestRidge({ y: 470, amp: 40, seed: 43, trees: 13, hMin: 96, hMax: 150 });
  return (
    <>
      <div className="absolute inset-0" aria-hidden="true">
        <svg viewBox={VB} preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full">
          {Array.from({ length: 28 }, (_, i) => (
            <circle key={i} cx={rnd(19, i) * 1200} cy={rnd(23, i) * 220} r={0.9 + rnd(29, i) * 1.5} fill="#fff" opacity={0.3 + rnd(31, i) * 0.45} />
          ))}
        </svg>
      </div>
      <Sun cx={960} cy={175} r={34} core="#fff6dc" halo="#ffe9a8" />
      <Layer depth={0.15} d={0}>
        <path d={far.d} fill="#5f8790" />
        {far.caps.map((c, i) => <path key={i} d={c} fill="#eef5f6" />)}
      </Layer>
      <Layer depth={0.35} d={1}>
        <path d={back.ridge} fill="#2c5a50" />
        {back.trees.map((t, i) => (
          <g key={i}>
            <path d={t.d} fill="#2c5a50" />
            {t.caps.map((c, k) => <path key={k} d={c} fill="#dfeceb" />)}
          </g>
        ))}
      </Layer>
      <Layer depth={0.55} d={2}>
        <path d={front.ridge} fill="#173d34" />
        {front.trees.map((t, i) => (
          <g key={i}>
            <path d={t.d} fill="#173d34" />
            {t.caps.map((c, k) => <path key={k} d={c} fill="#eaf3f2" />)}
          </g>
        ))}
        {/* Jibhi waterfall, falling out of the forest on the left */}
        <path d="M206 430 C214 460 200 488 212 520 L238 520 C228 488 240 458 230 430Z" fill="#cfe9f2" />
        <path d="M216 446 C220 470 212 492 220 516" stroke="#fff" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.85" />
      </Layer>
      <Layer depth={0.75} d={3}>
        <Homestay transform="translate(830 512) scale(0.82)" />
      </Layer>
      <Layer depth={0.9} d={4}>
        {/* snow bank, then the river, then the near bank */}
        <path d={ridgePath({ y: 512, amp: 14, seed: 47, bumps: 2 })} fill="#e9f1f2" />
        <path d="M-60 548 C180 526 420 566 640 540 S1020 526 1260 546 L1260 600 L-60 600Z" fill="#4f93ad" />
        <path d="M-60 560 C200 544 420 578 640 556 S1020 544 1260 560" stroke="#9fd3ea" strokeWidth="6" fill="none" />
        <g className="drift" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.8">
          {Array.from({ length: 9 }, (_, i) => (
            <path key={i} d={`M${40 + i * 135 + rnd(53, i) * 40} ${566 + (i % 2) * 10}h${30 + rnd(59, i) * 26}`} />
          ))}
        </g>
        <path d={ridgePath({ y: 590, amp: 10, seed: 61, bumps: 3 })} fill="#f4f8fa" />
      </Layer>
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <svg viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" className="snowfall snowfall-soft absolute inset-x-0 -top-full h-[200%] w-full">
          {Array.from({ length: 36 }, (_, i) => (
            <circle key={i} cx={rnd(67, i) * 1200} cy={rnd(71, i) * 600} r={1.4 + rnd(73, i) * 2.4} fill="#fff" opacity={0.7} />
          ))}
        </svg>
      </div>
    </>
  );
}

/**
 * Manali–Kasol: dusk in the Parvati valley. Snow peaks beyond, two steep forested slopes
 * meeting at the river, Tosh's wooden houses lit up on the right, and steam off the hot springs.
 */
function ValleyScene() {
  const v = valleyShapes();
  return (
    <>
      <div className="absolute inset-0" aria-hidden="true">
        <svg viewBox={VB} preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full">
          {Array.from({ length: 34 }, (_, i) => (
            <circle key={i} cx={rnd(79, i) * 1200} cy={rnd(83, i) * 230} r={0.9 + rnd(89, i) * 1.6} fill="#fff" opacity={0.3 + rnd(97, i) * 0.5} />
          ))}
        </svg>
      </div>
      <Sun cx={880} cy={200} r={36} core="#ffe3cf" halo="#f2a0a6" />
      <Layer depth={0.15} d={0}>
        <path d={v.far.d} fill="#86689a" />
        {v.far.caps.map((c, i) => <path key={i} d={c} fill="#f6eaf1" />)}
      </Layer>
      <Layer depth={0.4} d={1}>
        <path d={v.left.d} fill="#4c3564" />
        <path d={v.right.d} fill="#4c3564" />
        {[...v.left.trees, ...v.right.trees].map((t, i) => (
          <g key={i}>
            <path d={t.d} fill="#4c3564" />
            {t.caps.map((c, k) => <path key={k} d={c} fill="#efe4ef" />)}
          </g>
        ))}
      </Layer>
      <Layer depth={0.6} d={2}>
        <path d={v.river} fill="#5cc0bd" />
        <path d={v.glint} stroke="#c3f0ea" strokeWidth="5" strokeLinecap="round" fill="none" />
        {/* Tosh: wooden houses on the right slope, windows lit */}
        <Homestay transform="translate(905 470) scale(0.36)" smoke={false} />
        <Homestay transform="translate(1010 452) scale(0.3)" />
      </Layer>
      <Layer depth={0.9} d={3}>
        <path d={v.bankL} fill="#2b1d3d" />
        <path d={v.bankR} fill="#2b1d3d" />
        <path d={v.snowL} fill="#f1e8f0" />
        {/* Manikaran: steam off the hot springs on the near bank */}
        <g fill="#fff">
          {[0, 1, 2, 3].map((i) => (
            <circle key={i} className="smoke" cx={250 + i * 26} cy={520} r={12 + i * 2} style={{ animationDelay: `${i * 1.2}s` }} />
          ))}
        </g>
      </Layer>
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <svg viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" className="snowfall snowfall-soft absolute inset-x-0 -top-full h-[200%] w-full">
          {Array.from({ length: 30 }, (_, i) => (
            <circle key={i} cx={rnd(101, i) * 1200} cy={rnd(103, i) * 600} r={1.4 + rnd(107, i) * 2.2} fill="#fff" opacity={0.7} />
          ))}
        </svg>
      </div>
    </>
  );
}

/**
 * Nepal: dawn over the Annapurnas. Machhapuchhre's fishtail rises behind green foothills, Phewa Lake
 * catches the first light with a boat on it, and a stupa with prayer flags stands on the near bank.
 */
function HimalScene() {
  const h = himalShapes();
  return (
    <>
      <div className="absolute inset-0" aria-hidden="true">
        <svg viewBox={VB} preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full">
          {Array.from({ length: 26 }, (_, i) => (
            <circle key={i} cx={rnd(109, i) * 1200} cy={rnd(113, i) * 190} r={0.9 + rnd(127, i) * 1.4} fill="#fff" opacity={0.25 + rnd(131, i) * 0.45} />
          ))}
        </svg>
      </div>
      <Sun cx={300} cy={290} r={46} core="#fff0c9" halo="#ffb98a" />
      <Layer depth={0.15} d={0}>
        <path d={h.far.d} fill="#8f7fb4" />
        {h.far.caps.map((c, i) => <path key={i} d={c} fill="#fbe9ea" />)}
      </Layer>
      <Layer depth={0.3} d={1}>
        <path d={h.fish} fill="#6a5a98" />
        {h.fishCaps.map((c, i) => <path key={i} d={c} fill="#fff4f0" />)}
      </Layer>
      <Layer depth={0.5} d={2}>
        <path d={h.hills} fill="#2f5d58" />
        <path d={ridgePath({ y: 486, amp: 18, seed: 89, bumps: 4 })} fill="#244b4c" />
      </Layer>
      <Layer depth={0.7} d={3}>
        <path d={h.lake} fill="#58a6bd" />
        <path d={h.glint} stroke="#ffd9c2" strokeWidth="5" strokeLinecap="round" fill="none" />
        <g className="drift drift-slow">
          <Dhoni transform="translate(700 548)" />
        </g>
      </Layer>
      <Layer depth={0.9} d={4}>
        <path d={h.bank} fill="#2b3f3b" />
        <Stupa transform="translate(160 548) scale(1.15)" />
      </Layer>
    </>
  );
}

/**
 * Kashmir: a winter evening. The Pir Panjal under snow, the Gulmarg gondola gliding up its slope,
 * houseboats with their windows lit along Dal Lake, a shikara being paddled across, and soft snow.
 */
function DalScene() {
  const k = dalShapes();
  return (
    <>
      <div className="absolute inset-0" aria-hidden="true">
        <svg viewBox={VB} preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full">
          {Array.from({ length: 40 }, (_, i) => (
            <circle key={i} cx={rnd(179, i) * 1200} cy={rnd(181, i) * 230} r={0.9 + rnd(191, i) * 1.6} fill="#fff" opacity={0.3 + rnd(193, i) * 0.5} />
          ))}
        </svg>
      </div>
      <Sun cx={330} cy={200} r={32} core="#f3f6ff" halo="#b9cff0" />
      <Layer depth={0.15} d={0}>
        <path d={k.far.d} fill="#4f6d9e" />
        {k.far.caps.map((c, i) => <path key={i} d={c} fill="#eef4ff" />)}
      </Layer>
      <Layer depth={0.35} d={1}>
        <path d={k.slope} fill="#e4edf8" />
        <path d={k.slopeShade} fill="#cddbee" />
        {k.pines.map((d, i) => <path key={i} d={d} fill="#2b4566" />)}
        {k.stations.map((d, i) => <path key={`s${i}`} d={d} fill="#7a4126" />)}
        {k.pylons.map((d, i) => <path key={`p${i}`} d={d} fill="#1d2b44" />)}
        <Gondola />
      </Layer>
      <Layer depth={0.55} d={2}>
        <path d={k.hills} fill="#23395c" />
      </Layer>
      <Layer depth={0.75} d={3}>
        <path d={k.lake} fill="#30598a" />
        <g className="glint" stroke="#9cc0e6" strokeWidth="4" strokeLinecap="round" opacity="0.7">
          <path d="M520 530 h60 M640 546 h90 M860 528 h70 M980 556 h110 M90 570 h80" />
        </g>
        <Houseboat transform="translate(250 516) scale(0.9)" />
        <Houseboat transform="translate(470 512) scale(0.72)" smoke={false} windows={6} />
        <g className="drift drift-slow">
          <Shikara transform="translate(720 542) scale(1.3)" />
        </g>
      </Layer>
      <Layer depth={0.9} d={4}>
        <path d={k.bank} fill="#eef4fb" />
      </Layer>
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <svg viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" className="snowfall snowfall-soft absolute inset-x-0 -top-full h-[200%] w-full">
          {Array.from({ length: 34 }, (_, i) => (
            <circle key={i} cx={rnd(197, i) * 1200} cy={rnd(199, i) * 600} r={1.4 + rnd(211, i) * 2.4} fill="#fff" opacity={0.7} />
          ))}
        </svg>
      </div>
    </>
  );
}

/**
 * Ooty: a misty morning in the Nilgiris. Blue-green ranges, the hill the Coonoor ghat winds up with cars
 * climbing it hairpin by hairpin, pines along its foot, and Emerald Lake with pedal swans in front of the tea.
 */
function NilgiriScene() {
  const k = nilgiriShapes();
  return (
    <>
      <Sun cx={300} cy={235} r={40} core="#fff6cf" halo="#fde9a0" />
      <Layer depth={0.15} d={0}>
        <path d={k.far} fill="#8fbfae" />
        <g className="drift drift-slow" fill="#f4faf3" opacity="0.55">
          <path d={cloudPath(250, 372, 1.1)} />
          <path d={cloudPath(900, 330, 0.9)} />
        </g>
      </Layer>
      <Layer depth={0.3} d={1}>
        <path d={k.mid} fill="#5fa08a" />
        <g className="drift" fill="#f4faf3" opacity="0.5">
          <path d={cloudPath(640, 446, 1.2)} />
          <path d={cloudPath(80, 440, 0.8)} />
        </g>
      </Layer>
      <Layer depth={0.5} d={2}>
        <path d={k.hill} fill="#2f7c5e" />
        {k.terraces.map((d, i) => <path key={i} d={d} fill="none" stroke="#3f9972" strokeWidth="18" strokeLinecap="round" opacity="0.55" />)}
        <path d={k.road} fill="none" stroke="#17483a" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
        <path d={k.road} fill="none" stroke="#e9d9ae" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        <path d={k.road} fill="none" stroke="#b79a5c" strokeWidth="1.6" strokeDasharray="7 9" opacity="0.8" />
        <GhatCar f={0.12} body="#c8512a" />
        <GhatCar f={0.5} body="#2f6fd0" />
        <GhatCar f={0.83} body="#ffd43b" />
      </Layer>
      <Layer depth={0.7} d={3}>
        <path d={k.pines.ridge} fill="#1d5a45" />
        {k.pines.trees.map((t, i) => <path key={i} d={t.d} fill="#1d5a45" />)}
      </Layer>
      <Layer depth={0.85} d={4}>
        <path d={k.lake} fill="#2f9e8c" />
        <g className="glint" stroke="#c7efe2" strokeWidth="4" strokeLinecap="round" opacity="0.7">
          <path d={k.glint} />
        </g>
        <g className="drift drift-slow"><PedalSwan transform="translate(250 560) scale(1.1)" /></g>
        <PedalSwan transform="translate(110 588) scale(0.9)" body="#ffd43b" />
        <path d={k.bank} fill="#17603f" />
        {teaRows({ y: 588, rows: 3, seed: 9, gap: 26, x0: 520 }).map((r, i) => <path key={i} d={r.d} fill={r.dark ? "#124c33" : "#1a6b45"} />)}
        <path d={k.left} fill="#124c33" />
      </Layer>
    </>
  );
}

/**
 * Thailand: sunset over the water. Wat Arun's lamps come on across the river, Krabi's limestone karsts
 * stand out of the Andaman, a longtail boat motors in with its ribbons flying, and the flight from Kochi
 * crosses the sky.
 */
function AndamanScene() {
  const k = andamanShapes();
  return (
    <>
      <div className="absolute inset-0" aria-hidden="true">
        <svg viewBox={VB} preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full">
          {Array.from({ length: 22 }, (_, i) => (
            <circle key={i} cx={rnd(229, i) * 1200} cy={rnd(233, i) * 190} r={0.9 + rnd(239, i) * 1.4} fill="#fff" opacity={0.25 + rnd(241, i) * 0.45} />
          ))}
          <Plane />
        </svg>
      </div>
      <Layer depth={0.1} d={0} className="overflow-visible">
        <g className="andaman-lift">
          <SunsetSun cx={645} cy={398} r={112} />
        </g>
      </Layer>
      <Layer depth={0.3} d={1}>
        <g className="andaman-lift">
          <path d={k.karstFar} fill="#7d3566" />
          <path d={k.karstNear} fill="#55235a" />
        </g>
      </Layer>
      <Layer depth={0.45} d={2}>
        <g className="andaman-lift">
          <path d={k.shore} fill="#35164a" />
          <WatArun transform="translate(350 442) scale(0.88)" />
        </g>
      </Layer>
      <Layer depth={0.65} d={3}>
        <g className="andaman-lift">
          <path d={k.sea} fill="#1f8a92" />
          <g className="glint" stroke="#ffdc85" strokeWidth="6" strokeLinecap="round" fill="none">
            <path d={k.reflection} />
          </g>
          <path d={k.ripples} stroke="#8fd6d0" strokeWidth="3.5" strokeLinecap="round" fill="none" opacity="0.6" />
        </g>
      </Layer>
      <Layer depth={0.85} d={4} className="overflow-visible">
        <g className="andaman-lift">
          <path d={k.swell} fill="#146a78" />
          <g className="sail-in">
            <g className="drift">
              <Longtail transform="translate(455 540) scale(1.05)" />
            </g>
          </g>
          <g className="drift drift-slow">
            <Longtail transform="translate(870 482) scale(0.42)" />
          </g>
        </g>
      </Layer>
    </>
  );
}

/**
 * Kedarkantha: the summit push before dawn. A moon over the far ranges, a string of headlamps climbing the
 * zigzag to the flag, two tents glowing at camp among snow-loaded deodars, and soft snow.
 */
function SummitScene() {
  const k = summitShapes();
  return (
    <>
      <div className="absolute inset-0" aria-hidden="true">
        <svg viewBox={VB} preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full">
          {Array.from({ length: 52 }, (_, i) => (
            <circle key={i} cx={rnd(269, i) * 1200} cy={rnd(271, i) * 280} r={0.9 + rnd(277, i) * 1.7} fill="#fff" opacity={0.3 + rnd(281, i) * 0.55} />
          ))}
        </svg>
      </div>
      <div className="summit-moon absolute inset-0">
        <Sun cx={790} cy={215} r={30} core="#fff6d8" halo="#9fb2ee" />
      </div>
      <Layer depth={0.15} d={0} className="overflow-visible">
        <g className="summit-lift">
          <path d={k.far.d} fill="#4a5c9e" />
          {k.far.caps.map((c, i) => <path key={i} d={c} fill="#dbe4fb" />)}
        </g>
      </Layer>
      <Layer depth={0.4} d={1} className="overflow-visible">
        <g className="summit-lift">
          <g className="summit-aside">
            <path d={k.peak} fill="#eef3fc" />
            <path d={k.shade} fill="#c3d0ec" />
            <path d={k.cap} fill="#fff" />
            <Headlamps d={k.trail} />
            <SummitFlag transform="translate(600 216)" />
          </g>
        </g>
      </Layer>
      <Layer depth={0.65} d={2} className="overflow-visible">
        <g className="summit-lift">
          {[k.left, k.right].map((f, n) => (
            <g key={n}>
              <path d={f.ridge} fill="#1b2a5c" />
              {f.trees.map((t, i) => (
                <g key={i}>
                  <path d={t.d} fill="#1b2a5c" />
                  {t.caps.map((c, j) => <path key={j} d={c} fill="#e6eefc" />)}
                </g>
              ))}
            </g>
          ))}
        </g>
      </Layer>
      <Layer depth={0.9} d={3} className="overflow-visible">
        <g className="summit-lift">
          <path d={k.ground} fill="#dfe8f8" />
          <g className="summit-aside">
            <Tent transform="translate(486 566)" />
            <Tent transform="translate(722 572) scale(0.82)" body="#e2452f" shade="#8f2418" />
          </g>
        </g>
      </Layer>
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <svg viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" className="snowfall snowfall-soft absolute inset-x-0 -top-full h-[200%] w-full">
          {Array.from({ length: 40 }, (_, i) => (
            <circle key={i} cx={rnd(283, i) * 1200} cy={rnd(293, i) * 600} r={1.4 + rnd(307, i) * 2.4} fill="#fff" opacity={0.7} />
          ))}
        </svg>
      </div>
    </>
  );
}

/**
 * Rajasthan at sunset: the sun going down behind Jaisalmer Fort, its window lights coming on one row at a time,
 * a camel caravan walking a dune crest, and a camp with a fire and a khejri tree in front. Stars come out above.
 */
function DesertScene() {
  const k = desertShapes();
  return (
    <>
      <div className="absolute inset-0" aria-hidden="true">
        <svg viewBox={VB} preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full">
          {Array.from({ length: 34 }, (_, i) => (
            <circle key={i} className={i % 3 === 0 ? "glint" : undefined} cx={rnd(331, i) * 1200} cy={rnd(337, i) * 230} r={0.9 + rnd(347, i) * 1.5} fill="#fff" opacity={0.3 + rnd(349, i) * 0.5} style={{ animationDelay: `${(i % 7) * -0.6}s` }} />
          ))}
        </svg>
      </div>
      <Layer depth={0.1} d={0} className="overflow-visible">
        <g className="desert-lift">
          <g className="desert-aside">
            <SunsetSun cx={600} cy={380} r={104} />
          </g>
        </g>
      </Layer>
      <Layer depth={0.25} d={1}>
        <g className="desert-lift">
          <path d={k.far} fill="#e0705c" />
        </g>
      </Layer>
      <Layer depth={0.4} d={2}>
        <g className="desert-lift">
          <g className="desert-aside">
            <JaisalmerFort transform="translate(600 506) scale(0.8)" />
          </g>
          <path d={k.mid} fill="#b8503a" />
          <path d={k.midRipples} stroke="#d46a45" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.7" />
        </g>
      </Layer>
      <Layer depth={0.6} d={3} className="overflow-visible">
        <g className="desert-lift">
          <path d={k.crest} fill="#8a3345" />
          <g className="caravan">
            <g transform="translate(560 530) scale(0.62)"><Camel transform="translate(0 0)" /></g>
            <g transform="translate(634 531) scale(0.58)"><Camel transform="translate(0 0)" turban="#ffd43b" phase={1} /></g>
            <g transform="translate(704 532) scale(0.54)"><Camel transform="translate(0 0)" phase={2} /></g>
          </g>
        </g>
      </Layer>
      <Layer depth={0.85} d={4}>
        <g className="desert-lift">
          <path d={k.near} fill="#4a1d3a" />
          <path d={k.nearRipples} stroke="#6b2d48" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.8" />
          <g className="desert-aside">
            <CampHut transform="translate(430 566) scale(1.05)" />
            <CampHut transform="translate(770 572) scale(0.85)" body="#c97a3f" />
            <Campfire transform="translate(600 570)" />
          </g>
          <Khejri transform="translate(200 560) scale(1.1)" fill="#2a1230" />
        </g>
      </Layer>
    </>
  );
}

/**
 * Paro at dawn: the sun coming up behind Tiger's Nest, its windows glowing on the cliff, pilgrims climbing the trail,
 * prayer flags fluttering down from the summit to the poles below, and mist drifting between the pines.
 */
function BhutanScene() {
  const k = bhutanShapes();
  return (
    <>
      <div className="bhutan-sun absolute inset-0">
        <Sun cx={800} cy={236} r={50} core="#fff0c2" halo="#ffc982" />
      </div>
      <Layer depth={0.15} d={0} className="overflow-visible">
        <g className="bhutan-lift">
          <path d={k.far.d} fill="#7b83bb" />
          {k.far.caps.map((c, i) => <path key={i} d={c} fill="#fbe3d6" />)}
        </g>
      </Layer>
      <Layer depth={0.35} d={1} className="overflow-visible">
        <g className="bhutan-lift">
          <g className="drift drift-slow">
            {Array.from({ length: 9 }, (_, i) => (
              <path key={i} d={cloudPath(-140 + i * 170 + rnd(411, i) * 50, 452 + (i % 3) * 16, 0.8 + rnd(413, i) * 0.5)} fill="#fff" opacity="0.5" />
            ))}
          </g>
        </g>
      </Layer>
      <Layer depth={0.5} d={2} className="overflow-visible">
        <g className="bhutan-lift">
          <g className="bhutan-aside">
            <path d={k.cliff} fill="#54486e" />
            <path d={k.cliffShade} fill="#3c3355" />
            <path d="M566,196 L584,290 L566,334 M616,250 L644,334 L612,436 M690,330 L716,420 L704,520" stroke="#3c3355" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.7" />
            <path d="M530,360 L536,470 L520,540" stroke="#6f6190" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.7" />
            <TigersNest transform="translate(520 334)" />
            <Pilgrims d={k.trail} />
            <FlagLine from={[640, 170]} to={[884, 474]} sag={30} n={13} />
            <FlagLine from={[700, 228]} to={[962, 490]} sag={26} n={11} />
          </g>
        </g>
      </Layer>
      <Layer depth={0.65} d={3} className="overflow-visible">
        <g className="bhutan-lift">
          <g className="drift">
            {Array.from({ length: 7 }, (_, i) => (
              <path key={i} d={cloudPath(-60 + i * 200 + rnd(417, i) * 60, 512 + (i % 2) * 10, 0.9 + rnd(419, i) * 0.4)} fill="#fff" opacity="0.4" />
            ))}
          </g>
          <path d={k.hills.ridge} fill="#245f5a" />
          {k.hills.trees.map((t, i) => <path key={i} d={t.d} fill="#245f5a" />)}
        </g>
      </Layer>
      <Layer depth={0.85} d={4} className="overflow-visible">
        <g className="bhutan-lift">
          <path d={k.near} fill="#123c40" />
          <g className="bhutan-aside">
            <FlagPole transform="translate(884 580)" h={106} />
            <FlagPole transform="translate(962 586)" h={96} />
          </g>
        </g>
      </Layer>
    </>
  );
}

/**
 * Sohra in the clouds: rain slanting through the mist, a waterfall pouring down the gorge wall, trekkers crossing
 * the Nongriat double-decker root bridge in both directions, and a boat floating on the Umngot's glass-clear water.
 */
function MeghalayaScene() {
  const k = meghalayaShapes();
  const dim = (r: number, i: number) => 0.9 + rnd(r, i) * 0.5;
  return (
    <>
      <div className="megh-sun absolute inset-0">
        <Sun cx={790} cy={226} r={44} core="#fff6d6" halo="#d6f1d0" />
      </div>
      <Layer depth={0.15} d={0} className="overflow-visible">
        <g className="meghalaya-lift">
          <path d={k.far} fill="#7fb8a6" />
          <g className="drift drift-slow">
            {Array.from({ length: 9 }, (_, i) => (
              <path key={i} d={cloudPath(-140 + i * 170 + rnd(511, i) * 50, 438 + (i % 3) * 16, dim(513, i))} fill="#fff" opacity="0.6" />
            ))}
          </g>
        </g>
      </Layer>
      <Layer depth={0.35} d={1} className="overflow-visible">
        <g className="meghalaya-lift">
          <path d={k.mid} fill="#4a9a7f" />
          <g className="drift">
            {Array.from({ length: 8 }, (_, i) => (
              <path key={i} d={cloudPath(-100 + i * 190 + rnd(517, i) * 60, 500 + (i % 2) * 14, dim(519, i))} fill="#fff" opacity="0.5" />
            ))}
          </g>
        </g>
      </Layer>
      <Layer depth={0.5} d={2} className="overflow-visible">
        <g className="meghalaya-lift">
          <g className="meghalaya-aside">
            <path d={k.wall} fill="#1f5a50" />
            <path d={k.wallShade} fill="#17463f" />
            <path d="M600,330 L612,430 L596,520 M668,300 L676,380 M880,300 L872,400 L884,500 M960,330 L952,430" stroke="#17463f" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.8" />
            {k.lip.map((c, i) => <circle key={i} cx={c.x} cy={c.y} r={c.r} fill={i % 3 ? "#2f8a5f" : "#3aa56a"} />)}
            <path d={k.fall} fill="#f4fbfb" opacity="0.93" />
            <FallStreaks lines={k.fallLines} />
            <FallMist cx={770} cy={546} />
          </g>
        </g>
      </Layer>
      <Layer depth={0.65} d={3} className="overflow-visible">
        <g className="meghalaya-lift">
          <g className="meghalaya-aside">
            <path d={k.bankL} fill="#143d33" />
            <path d={k.bankR} fill="#143d33" />
            <path d={k.trunkL} fill="#5a4636" />
            <path d={k.trunkR} fill="#5a4636" />
            {k.canopyL.map(([x, y, r], i) => <circle key={"l" + i} cx={x} cy={y} r={r} fill={i % 2 ? "#2a8a52" : "#1f7a4a"} />)}
            {k.canopyR.map(([x, y, r], i) => <circle key={"r" + i} cx={x} cy={y} r={r} fill={i % 2 ? "#2a8a52" : "#1f7a4a"} />)}
            <RootBridge transform="translate(574 478)" />
          </g>
        </g>
      </Layer>
      <Layer depth={0.85} d={4} className="overflow-visible">
        <g className="meghalaya-lift">
          <path d={k.river} fill="#3dbfb4" />
          <path d={k.bed} fill="#2a9a95" />
          <g fill="none" stroke="#a8eee4" strokeWidth="3" strokeLinecap="round">
            {Array.from({ length: 14 }, (_, i) => (
              <path key={i} className="glint" style={{ animationDelay: `${-i * 0.7}s` }} d={`M${-20 + i * 96 + rnd(521, i) * 30},${572 + (i % 3) * 10} h${22 + rnd(523, i) * 22}`} />
            ))}
          </g>
          <g className="meghalaya-aside">
            <DawkiBoat transform="translate(690 574)" />
          </g>
          <Fern x={40} y={640} h={132} phase={0} />
          <Fern x={128} y={650} h={84} phase={2} flip />
          <Fern x={1170} y={640} h={124} phase={1} flip />
          <Fern x={1080} y={652} h={78} phase={3} />
        </g>
      </Layer>
      <Layer depth={0.95} d={5} className="overflow-visible">
        <Rain />
      </Layer>
    </>
  );
}

/**
 * Pahalgam in Chillai Kalan: snow peaks over the pine slopes of Betaab, a lit wooden house, a union taxi
 * working along the road, the Lidder running between snow banks and snow coming down in three depths.
 */
function PahalgamScene() {
  const k = pahalgamShapes();
  const forest = (f: { ridge: string; trees: { d: string; caps: string[] }[] }, fill: string) => (
    <>
      <path d={f.ridge} fill={fill} />
      {f.trees.map((t, i) => (
        <g key={i}>
          <path d={t.d} fill={fill} />
          {t.caps.map((c, j) => <path key={j} d={c} fill="#eef5ff" />)}
        </g>
      ))}
    </>
  );
  return (
    <>
      <div className="pahal-sun absolute inset-0">
        <Sun cx={790} cy={206} r={36} core="#fffbe8" halo="#cfe0ff" />
      </div>
      <Layer depth={0.15} d={0} className="overflow-visible">
        <g className="pahal-lift">
          <path d={k.far.d} fill="#6d86b5" />
          {k.far.caps.map((c, i) => <path key={i} d={c} fill="#f4f8ff" />)}
        </g>
      </Layer>
      <Layer depth={0.3} d={1} className="overflow-visible">
        <g className="pahal-lift">
          <path d={k.mid.d} fill="#4c6390" />
          {k.mid.caps.map((c, i) => <path key={i} d={c} fill="#e3ecfb" />)}
        </g>
      </Layer>
      <Layer depth={0.45} d={2} className="overflow-visible">
        <g className="pahal-lift">{forest(k.back, "#2c4a68")}</g>
      </Layer>
      <Layer depth={0.65} d={3} className="overflow-visible">
        <g className="pahal-lift">
          <path d={k.snow} fill="#eef4fc" />
          {forest(k.left, "#17324a")}
          {forest(k.right, "#17324a")}
          <path d={k.road} fill="none" stroke="#8496b8" strokeWidth="13" strokeLinecap="round" />
          <g className="pahal-aside">
            <Homestay transform="translate(468 508) scale(0.42)" />
          </g>
          <g className="taxi-run">
            <UnionTaxi transform="translate(770 521)" />
          </g>
        </g>
      </Layer>
      <Layer depth={0.85} d={4} className="overflow-visible">
        <g className="pahal-lift">
          <path d={k.river} fill="#3f8fb8" />
          <Current lines={k.currents} />
          <path d={k.bank} fill="#fbfdff" />
          <Boulder x={528} y={592} />
          <Boulder x={722} y={580} s={0.75} />
          <Boulder x={606} y={552} s={0.45} />
          <Boulder x={352} y={590} s={0.6} />
        </g>
      </Layer>
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <Flurry />
      </div>
    </>
  );
}

/**
 * Lakshadweep at sunrise: the sun coming up behind the passenger ship on the open sea, a sand islet with
 * swaying palms inside the reef, the lagoon in clear turquoise with coral heads showing and a tour boat in front.
 */
function LakshadweepScene() {
  const k = lakshadweepShapes();
  return (
    <>
      <div className="laksh-sun absolute inset-0">
        <Sun cx={500} cy={392} r={46} core="#fff3c4" halo="#ffd9a0" />
      </div>
      <Layer depth={0.1} d={0} className="overflow-visible">
        <g className="laksh-lift drift drift-slow" fill="#ffe9d2" opacity="0.55">
          <path d={cloudPath(220, 300, 1.2)} />
          <path d={cloudPath(980, 250, 1)} />
          <path d={cloudPath(640, 330, 0.8)} />
        </g>
      </Layer>
      <Layer depth={0.3} d={1} className="overflow-visible">
        <g className="laksh-lift">
          <path d={k.sea} fill="#1f95ad" />
          <g className="laksh-aside">
            <path d={k.glint} stroke="#ffe1a8" strokeWidth="6" strokeLinecap="round" fill="none" className="glint" />
            <g className="drift drift-slow">
              <PassengerShip transform="translate(470 410) scale(0.46)" />
            </g>
          </g>
        </g>
      </Layer>
      <Layer depth={0.55} d={2} className="overflow-visible">
        <g className="laksh-lift">
          <path d={k.lagoon} fill="#46cfc4" />
          <path d={k.coral} fill="#1f9d98" opacity="0.65" />
          <path d={k.reef} stroke="#fff" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.85" />
          <g className="laksh-aside">
            <path d={k.shallows} fill="#a6f0de" />
            <path d={k.islet} fill="#f6e6bf" />
            <Palm transform="translate(584 502)" h={150} lean={-1} />
            <Palm transform="translate(662 504)" h={124} />
            <Palm transform="translate(738 506)" h={150} lean={-1} />
            <Palm transform="translate(802 514)" h={98} />
          </g>
        </g>
      </Layer>
      <Layer depth={0.85} d={3} className="overflow-visible">
        <g className="laksh-lift">
          <path d={k.ripples} stroke="#e6fbff" strokeWidth="3.5" strokeLinecap="round" fill="none" opacity="0.6" className="glint" />
          <g className="laksh-aside">
            <g className="sail-in">
              <g className="drift">
                <LagoonBoat transform="translate(470 568) scale(0.9)" />
              </g>
            </g>
          </g>
          <path d={k.swell} fill="#128aa3" />
        </g>
      </Layer>
    </>
  );
}

/**
 * The Andamans on a clear day: the ship from Chennai coming in past a rainforest headland, the flight home
 * overhead, a turquoise bay with coral showing and Radhanagar's white sand and tall trees in front.
 */
function RadhanagarScene() {
  const k = radhanagarShapes();
  return (
    <>
      <div className="absolute inset-0" aria-hidden="true">
        <svg viewBox={VB} preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full overflow-visible">
          <Plane />
        </svg>
      </div>
      <Layer depth={0.1} d={0} className="overflow-visible">
        <g className="radha-lift drift drift-slow" fill="#fff" opacity="0.7">
          <path d={cloudPath(250, 350, 1.1)} />
          <path d={cloudPath(690, 330, 0.8)} />
          <path d={cloudPath(1050, 345, 1.2)} />
        </g>
      </Layer>
      <Layer depth={0.3} d={1} className="overflow-visible">
        <g className="radha-lift">
          <path d={k.farIsles} fill="#4f9aa0" />
          <path d={k.sea} fill="#1679ad" />
          <path d={k.ripples} stroke="#bfeaf2" strokeWidth="3.5" strokeLinecap="round" fill="none" opacity="0.55" className="glint" />
          <g className="radha-aside">
            <path d={k.headBack} fill="#1e7a52" />
            <path d={k.headFront} fill="#165e3f" />
            <path d={k.headSand} fill="#fbeecb" />
          </g>
        </g>
      </Layer>
      <Layer depth={0.5} d={2} className="overflow-visible">
        <g className="radha-lift">
          <path d={k.bay} fill="#2fbcc4" />
          <path d={k.coral} fill="#1b929c" opacity="0.6" />
          <g className="radha-ship">
            <g className="sail-in">
              <g className="drift drift-slow">
                <IslandShip transform="translate(536 458) scale(0.52)" />
              </g>
            </g>
          </g>
        </g>
      </Layer>
      <Layer depth={0.7} d={3} className="overflow-visible">
        <g className="radha-lift">
          <path d={k.shallows} fill="#93e6da" />
          <path d={k.beach} fill="#fbeecb" />
          <path d={k.foam} stroke="#fff" strokeWidth="8" strokeLinecap="round" fill="none" className="glint" />
          <path d={k.dune} fill="#f1dba6" />
          <g className="radha-aside">
            <RainTree transform="translate(716 596)" h={196} />
            <RainTree transform="translate(806 588)" h={236} />
            <RainTree transform="translate(900 594)" h={184} />
          </g>
        </g>
      </Layer>
    </>
  );
}

/**
 * Valparai by bike: morning mist in the Anamalais, bikes climbing the hairpins through the tea, Athirappilly
 * Falls pouring over its rainforest cliff in three curtains, and two friends riding by in front.
 */
function ValparaiScene() {
  const k = valparaiShapes();
  return (
    <>
      <div className="valp-sun absolute inset-0">
        <Sun cx={600} cy={214} r={38} core="#fff6cf" halo="#fde9a0" />
      </div>
      <Layer depth={0.15} d={0} className="overflow-visible">
        <g className="valp-lift">
          <path d={k.far} fill="#4c8b81" />
          <g className="drift drift-slow" fill="#f4faf3" opacity="0.6">
            <path d={cloudPath(960, 300, 0.8)} />
            <path d={cloudPath(1130, 330, 1)} />
          </g>
        </g>
      </Layer>
      <Layer depth={0.3} d={1} className="overflow-visible">
        <g className="valp-lift">
          <path d={k.mid} fill="#3b7769" />
          <g className="valp-aside">
            <path d={k.hill} fill="#2f7c5e" />
            {k.terraces.map((d, i) => <path key={i} d={d} fill="none" stroke="#4bab7c" strokeWidth="15" strokeLinecap="round" opacity="0.5" />)}
            <path d={k.road} fill="none" stroke="#17483a" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
            <path d={k.road} fill="none" stroke="#e9d9ae" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
            <Walkers d={k.road} colors={["#e2452f", "#ffd43b", "#2f8fd0"]} gap={230} size={7} />
          </g>
          <g className="drift" fill="#f4faf3" opacity="0.5">
            <path d={cloudPath(1010, 420, 1)} />
            <path d={cloudPath(1180, 396, 0.9)} />
          </g>
        </g>
      </Layer>
      <Layer depth={0.5} d={2} className="overflow-visible">
        <g className="valp-lift">
          <g className="valp-aside">
            <path d={k.cliff} fill="#2b4f47" />
            <path d={k.cliffShade} fill="#1f3d38" />
            <path d={k.cracks} stroke="#1f3d38" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            {k.trees.map((t, i) => <circle key={i} cx={t.x} cy={t.y} r={t.r} fill={i % 3 ? "#1d6b45" : "#2a8a52"} />)}
            {k.falls.map((d, i) => <path key={i} d={d} fill="#f4fbfb" />)}
            <FallStreaks lines={k.fallLines} />
          </g>
        </g>
      </Layer>
      <Layer depth={0.65} d={3} className="overflow-visible">
        <g className="valp-lift">
          <path d={k.pool} fill="#3fa9a6" />
          <g className="valp-aside">
            <FallMist cx={552} cy={530} />
            <FallMist cx={662} cy={530} />
            <path d={k.rocks} fill="#23423c" />
          </g>
        </g>
      </Layer>
      <Layer depth={0.85} d={4} className="overflow-visible">
        <g className="valp-lift">
          <path d={k.verge} fill="#1a6b45" />
          <path d={k.road2} fill="#3c4a50" />
          <path d={k.dashes} stroke="#f3e6bd" strokeWidth="3" strokeDasharray="26 22" fill="none" />
          <g className="taxi-run">
            <RiderBike transform="translate(640 594)" />
          </g>
          {teaRows({ y: 618, rows: 9, seed: 19, gap: 30 }).map((r, i) => <path key={i} d={r.d} fill={r.dark ? "#124c33" : "#1a6b45"} />)}
        </g>
      </Layer>
    </>
  );
}

/** Home: the logo's world, big. Green hills, a palm and the dotted orange route to a red pin. */
function HomeScene() {
  return (
    <>
      <Sun cx={860} cy={250} r={62} core="#f2a33a" halo="#f6c27a" />
      <Layer depth={0.2} d={0}>
        <path d={ridgePath({ y: 380, amp: 70, seed: 3, bumps: 3 })} fill="#7fb08f" />
      </Layer>
      <Layer depth={0.45} d={1} className="overflow-visible">
        <path d={ridgePath({ y: 450, amp: 70, seed: 9, bumps: 3 })} fill="#2a8a5f" />
        {/* palm */}
        <g transform="translate(765 458) scale(0.62)">
          <path d="M-8 0 Q-2 -120 18 -260 L30 -258 Q10 -120 8 0Z" fill="#165e3f" />
          <g transform="translate(24,-262)">
            {[-150, -110, -60, -20, 20, 60].map((a, i) => (
              <path key={i} d="M0 0 Q60 -26 130 10 Q60 -6 0 6Z" fill="#165e3f" transform={`rotate(${a})`} />
            ))}
          </g>
        </g>
      </Layer>
      <Layer depth={0.8} d={2}>
        <path d={ridgePath({ y: 520, amp: 46, seed: 14, bumps: 2 })} fill="#1e7a52" />
        <path className="route-dots" d="M150 590 C 260 520, 420 560, 520 500 S 760 430, 905 410" fill="none" stroke="#f2a33a" strokeWidth="9" strokeLinecap="round" strokeDasharray="0.1 22" />
        <g transform="translate(905 404)">
          <path d="M0 0 C-14 -18 -26 -32 -26 -50 a26 26 0 0 1 52 0 C26 -32 14 -18 0 0Z" fill="#e2452f" />
          <circle cy="-50" r="10" fill="#f7eed6" />
        </g>
      </Layer>
    </>
  );
}
