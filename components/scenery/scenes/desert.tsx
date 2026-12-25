import { SunsetSun } from "../Andaman";
import { Camel, CampHut, Campfire, JaisalmerFort, Khejri } from "../Desert";
import { rnd } from "../shapes";
import { desertShapes } from "../shapes/desert";
import { Layer, VB } from "./Layer";

/**
 * Rajasthan at sunset: the sun going down behind Jaisalmer Fort, its window lights coming on one row at a time,
 * a camel caravan walking a dune crest, and a camp with a fire and a khejri tree in front. Stars come out above.
 */
export default function DesertScene() {
  const k = desertShapes();
  return (
    <>
      <div className="absolute inset-0" aria-hidden="true">
        <svg viewBox={VB} preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full">
          {Array.from({ length: 34 }, (_, i) => (
            <circle key={i} className={i % 3 === 0 ? "glint" : undefined} cx={rnd(331, i) * 1200} cy={rnd(337, i) * 230} r={0.9 + rnd(347, i) * 1.5} fill="#fff" opacity={0.3 + rnd(349, i) * 0.5} style={{ animationDelay: `${(i % 7) * -0.6}s` }} />
          ))}
        </svg>
      </div>
      <Layer depth={0.1} d={0} className="overflow-visible">
        <g className="desert-lift">
          <g className="desert-aside">
            <SunsetSun cx={600} cy={380} r={104} />
          </g>
        </g>
      </Layer>
      <Layer depth={0.25} d={1}>
        <g className="desert-lift">
          <path d={k.far} fill="#e0705c" />
        </g>
      </Layer>
      <Layer depth={0.4} d={2}>
        <g className="desert-lift">
          <g className="desert-aside">
            <JaisalmerFort transform="translate(600 506) scale(0.8)" />
          </g>
          <path d={k.mid} fill="#b8503a" />
          <path d={k.midRipples} stroke="#d46a45" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.7" />
        </g>
      </Layer>
      <Layer depth={0.6} d={3} className="overflow-visible">
        <g className="desert-lift">
          <path d={k.crest} fill="#8a3345" />
          <g className="caravan">
            <g transform="translate(560 530) scale(0.62)"><Camel transform="translate(0 0)" /></g>
            <g transform="translate(634 531) scale(0.58)"><Camel transform="translate(0 0)" turban="#ffd43b" phase={1} /></g>
            <g transform="translate(704 532) scale(0.54)"><Camel transform="translate(0 0)" phase={2} /></g>
          </g>
        </g>
      </Layer>
      <Layer depth={0.85} d={4}>
        <g className="desert-lift">
          <path d={k.near} fill="#4a1d3a" />
          <path d={k.nearRipples} stroke="#6b2d48" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.8" />
          <g className="desert-aside">
            <CampHut transform="translate(430 566) scale(1.05)" />
            <CampHut transform="translate(770 572) scale(0.85)" body="#c97a3f" />
            <Campfire transform="translate(600 570)" />
          </g>
          <Khejri transform="translate(200 560) scale(1.1)" fill="#2a1230" />
        </g>
      </Layer>
    </>
  );
}
