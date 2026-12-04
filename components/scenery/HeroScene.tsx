import type { CSSProperties, ReactNode } from "react";
import { cloudPath, ridgePath, rnd, snowRange, teaRows } from "./shapes";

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

export function HeroScene({ scene }: { scene: "tea" | "snow" | "home" }) {
  if (scene === "snow") return <SnowScene />;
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

/** Home: the logo's world, big. Green hills, a palm and the dotted orange route to a red pin. */
function HomeScene() {
  return (
    <>
      <Sun cx={860} cy={250} r={62} core="#f2a33a" halo="#f6c27a" />
      <Layer depth={0.2} d={0}>
        <path d={ridgePath({ y: 380, amp: 70, seed: 3, bumps: 3 })} fill="#7fb08f" />
      </Layer>
      <Layer depth={0.45} d={1}>
        <path d={ridgePath({ y: 450, amp: 70, seed: 9, bumps: 3 })} fill="#2a8a5f" />
        {/* palm */}
        <g transform="translate(440 452) scale(0.62)">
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
