import type { CSSProperties } from "react";

/**
 * The New Year sky behind the guide's title: a string of festival lights that switch on bulb by bulb,
 * then rockets that streak up and burst. Pure SVG + CSS (globals.css, "event hero sky"); it pauses offscreen
 * and stays still for readers who ask for less motion.
 */

const COLOURS = ["#ffd43b", "#f2a33a", "#e2452f", "#9fd3ea", "#fffaee"];
const r1 = (v: number) => Math.round(v * 10) / 10;

// Festoon: the wire sags between posts every SPAN units; bulbs hang along each sag.
const W = 1600;
const SPAN = 200;
const SAG = 34;
const TOP = 6;
const wire = Array.from({ length: W / SPAN }, (_, i) => `Q${i * SPAN + SPAN / 2} ${TOP + SAG * 2} ${(i + 1) * SPAN} ${TOP}`).join("");
const bulbs = Array.from({ length: W / SPAN }, (_, i) =>
  [0.2, 0.4, 0.6, 0.8].map((t) => {
    // quadratic Bézier from (x0, TOP) through control (mid, TOP + 2·SAG) to (x1, TOP)
    const x = i * SPAN + t * SPAN;
    const y = TOP + 2 * t * (1 - t) * SAG * 2;
    return { x: r1(x), y: r1(y) };
  }),
).flat();

// Rockets: where each one bursts (in % of the sky), its colour and when it goes up.
const ROCKETS = [
  { x: 78, y: 26, c: 0, delay: 1.6 },
  { x: 92, y: 14, c: 2, delay: 3.1 },
  { x: 62, y: 10, c: 3, delay: 4.4 },
  { x: 86, y: 40, c: 1, delay: 5.9 },
];
const RAYS = Array.from({ length: 14 }, (_, i) => {
  const a = (i * Math.PI * 2) / 14;
  return { x1: r1(Math.cos(a) * 8), y1: r1(Math.sin(a) * 8), x2: r1(Math.cos(a) * 34), y2: r1(Math.sin(a) * 34), dx: r1(Math.cos(a) * 42), dy: r1(Math.sin(a) * 42) };
});

export function HeroSky() {
  return (
    <div className="hero-sky pointer-events-none absolute inset-x-0 top-0 h-[min(130vw,640px)] overflow-hidden md:h-[560px]" aria-hidden="true">
      <svg viewBox={`0 0 ${W} 90`} preserveAspectRatio="xMidYMin slice" className="festoon absolute inset-x-0 top-0 h-[90px] w-full">
        <path d={`M0 ${TOP}${wire}`} fill="none" stroke="#fffaee" strokeOpacity={0.35} strokeWidth={1.4} />
        {bulbs.map((b, i) => (
          <g key={i} className="bulb" style={{ "--i": i % 24, "--c": COLOURS[i % COLOURS.length] } as CSSProperties}>
            <line x1={b.x} y1={b.y - 6} x2={b.x} y2={b.y} stroke="#fffaee" strokeOpacity={0.35} strokeWidth={1.2} />
            <circle className="bulb-glow" cx={b.x} cy={b.y + 5} r={11} fill={COLOURS[i % COLOURS.length]} />
            <circle className="bulb-core" cx={b.x} cy={b.y + 5} r={4.2} fill={COLOURS[i % COLOURS.length]} />
          </g>
        ))}
      </svg>

      {ROCKETS.map((r, i) => (
        <svg
          key={i}
          viewBox="-50 -50 100 360"
          className="rocket absolute w-[110px] md:w-[130px]"
          style={{ left: `${r.x}%`, top: `${r.y}%`, translate: "-50% -14%", "--delay": `${r.delay}s` } as CSSProperties}
        >
          <line className="rocket-trail" x1={0} y1={300} x2={0} y2={250} stroke={COLOURS[r.c]} strokeWidth={3} strokeLinecap="round" />
          <g className="rocket-burst">
            {RAYS.map((a, k) => (
              <line key={k} x1={a.x1} y1={a.y1} x2={a.x2} y2={a.y2} stroke={COLOURS[(r.c + (k % 3)) % COLOURS.length]} strokeWidth={2.4} strokeLinecap="round" />
            ))}
            {RAYS.map((a, k) => (
              <circle key={`d${k}`} cx={a.dx} cy={a.dy} r={2} fill={COLOURS[(r.c + 1 + (k % 2)) % COLOURS.length]} />
            ))}
          </g>
        </svg>
      ))}
    </div>
  );
}
