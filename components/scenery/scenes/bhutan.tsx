import { FlagLine, FlagPole, Pilgrims, TigersNest } from "../Bhutan";
import { cloudPath, rnd } from "../shapes";
import { bhutanShapes } from "../shapes/bhutan";
import { Layer, Sun } from "./Layer";

/**
 * Paro at dawn: the sun coming up behind Tiger's Nest, its windows glowing on the cliff, pilgrims climbing the trail,
 * prayer flags fluttering down from the summit to the poles below, and mist drifting between the pines.
 */
export default function BhutanScene() {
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
