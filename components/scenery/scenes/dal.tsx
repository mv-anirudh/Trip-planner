import { Gondola, Houseboat, Shikara } from "../Dal";
import { rnd } from "../shapes";
import { dalShapes } from "../shapes/dal";
import { Layer, Sun, VB } from "./Layer";

/**
 * Kashmir: a winter evening. The Pir Panjal under snow, the Gulmarg gondola gliding up its slope,
 * houseboats with their windows lit along Dal Lake, a shikara being paddled across, and soft snow.
 */
export default function DalScene() {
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
