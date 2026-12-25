import { FallMist, FallStreaks, Walkers } from "../Meghalaya";
import { RiderBike } from "../Valparai";
import { cloudPath, teaRows } from "../shapes";
import { valparaiShapes } from "../shapes/valparai";
import { Layer, Sun } from "./Layer";

/**
 * Valparai by bike: morning mist in the Anamalais, bikes climbing the hairpins through the tea, Athirappilly
 * Falls pouring over its rainforest cliff in three curtains, and two friends riding by in front.
 */
export default function ValparaiScene() {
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
