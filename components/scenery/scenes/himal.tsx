import { Dhoni, Stupa } from "../Stupa";
import { ridgePath, rnd } from "../shapes";
import { himalShapes } from "../shapes/himal";
import { Layer, Sun, VB } from "./Layer";

/**
 * Nepal: dawn over the Annapurnas. Machhapuchhre's fishtail rises behind green foothills, Phewa Lake
 * catches the first light with a boat on it, and a stupa with prayer flags stands on the near bank.
 */
export default function HimalScene() {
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
