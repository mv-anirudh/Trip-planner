import { Homestay } from "../Homestay";
import { Boulder, Current, Flurry, UnionTaxi } from "../Pahalgam";
import { pahalgamShapes } from "../shapes/pahalgam";
import { Layer, Sun } from "./Layer";

/**
 * Pahalgam in Chillai Kalan: snow peaks over the pine slopes of Betaab, a lit wooden house, a union taxi
 * working along the road, the Lidder running between snow banks and snow coming down in three depths.
 */
export default function PahalgamScene() {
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
