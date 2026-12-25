import { Headlamps, SummitFlag, Tent } from "../Summit";
import { rnd } from "../shapes";
import { summitShapes } from "../shapes/summit";
import { Layer, Sun, VB } from "./Layer";

/**
 * Kedarkantha: the summit push before dawn. A moon over the far ranges, a string of headlamps climbing the
 * zigzag to the flag, two tents glowing at camp among snow-loaded deodars, and soft snow.
 */
export default function SummitScene() {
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
