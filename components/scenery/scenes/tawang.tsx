import { FlagLine } from "../Bhutan";
import { Flurry } from "../Pahalgam";
import { tawangShapes } from "../shapes/tawang";
import { HillCab, TawangMonastery } from "../Tawang";
import { Layer, Sun } from "./Layer";

/**
 * Tawang on a winter evening: the monastery lit on its snow ridge under a rising moon, prayer flags across the
 * road, the cab from Sela coming in on chains and snow falling in three depths.
 */
export default function TawangScene() {
  const k = tawangShapes();
  const forest = (r: { ridge: string; trees: { d: string; caps: string[] }[] }) =>
    r.trees.map((t, i) => (
      <g key={i}>
        <path d={t.d} fill="#1f2c50" />
        {t.caps.map((c, j) => <path key={j} d={c} fill="#eef3ff" />)}
      </g>
    ));
  return (
    <>
      <div className="tawang-moon absolute inset-0">
        <Sun cx={800} cy={150} r={26} core="#fff6d6" halo="#ffd9b0" />
      </div>
      <Layer depth={0.15} d={0} className="overflow-visible">
        <g className="tawang-lift tawang-far">
          <path d={k.far.d} fill="#6a6394" />
          {k.far.caps.map((c, i) => <path key={i} d={c} fill="#ffe4d6" />)}
        </g>
      </Layer>
      <Layer depth={0.3} d={1} className="overflow-visible">
        <g className="tawang-lift">
          <path d={k.mid.d} fill="#4b4a7c" />
          {k.mid.caps.map((c, i) => <path key={i} d={c} fill="#dcd9f0" />)}
        </g>
      </Layer>
      <Layer depth={0.5} d={2} className="overflow-visible">
        <g className="tawang-lift">
          <g className="tawang-aside">
            {/* the ridge runs on past the frame, so moving it sideways never shows an edge */}
            <path d="M-700,900 V500 H-40 V900Z M1240,900 V486 H1900 V900Z" fill="#e6e9f8" />
            <path d={k.ridge} fill="#e6e9f8" />
            <path d={k.ridgeShade} fill="#c3c8e6" />
            <path d={k.path} fill="none" stroke="#a9a6cc" strokeWidth="7" strokeLinecap="round" />
            <TawangMonastery transform="translate(602 384)" />
          </g>
        </g>
      </Layer>
      <Layer depth={0.65} d={3} className="overflow-visible">
        <g className="tawang-lift">
          {forest(k.left)}
          {forest(k.right)}
          <path d={k.field} fill="#f3f5fd" />
          <path d={k.road} fill="#7f83ab" />
          <g className="taxi-run"><HillCab transform="translate(760 572)" /></g>
        </g>
      </Layer>
      <Layer depth={0.85} d={4} className="overflow-visible">
        <g className="tawang-lift">
          <path d={k.bank} fill="#fbfcff" />
          <g className="tawang-flags">
            <path d="M330,604 V474 M880,604 V470" stroke="#2a1d2e" strokeWidth="5" strokeLinecap="round" />
            <FlagLine from={[330, 476]} to={[880, 472]} sag={30} n={24} />
          </g>
        </g>
      </Layer>
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <Flurry />
      </div>
    </>
  );
}
