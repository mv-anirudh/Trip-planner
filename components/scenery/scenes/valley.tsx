import { Homestay } from "../Homestay";
import { rnd } from "../shapes";
import { valleyShapes } from "../shapes/valley";
import { Layer, Sun, VB } from "./Layer";

/**
 * Manali–Kasol: dusk in the Parvati valley. Snow peaks beyond, two steep forested slopes
 * meeting at the river, Tosh's wooden houses lit up on the right, and steam off the hot springs.
 */
export default function ValleyScene() {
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
