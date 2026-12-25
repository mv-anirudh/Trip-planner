import { Longtail, Plane, SunsetSun, WatArun } from "../Andaman";
import { rnd } from "../shapes";
import { andamanShapes } from "../shapes/andaman";
import { Layer, VB } from "./Layer";

/**
 * Thailand: sunset over the water. Wat Arun's lamps come on across the river, Krabi's limestone karsts
 * stand out of the Andaman, a longtail boat motors in with its ribbons flying, and the flight from Kochi
 * crosses the sky.
 */
export default function AndamanScene() {
  const k = andamanShapes();
  return (
    <>
      <div className="absolute inset-0" aria-hidden="true">
        <svg viewBox={VB} preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full">
          {Array.from({ length: 22 }, (_, i) => (
            <circle key={i} cx={rnd(229, i) * 1200} cy={rnd(233, i) * 190} r={0.9 + rnd(239, i) * 1.4} fill="#fff" opacity={0.25 + rnd(241, i) * 0.45} />
          ))}
          <Plane />
        </svg>
      </div>
      <Layer depth={0.1} d={0} className="overflow-visible">
        <g className="andaman-lift">
          <SunsetSun cx={645} cy={398} r={112} />
        </g>
      </Layer>
      <Layer depth={0.3} d={1}>
        <g className="andaman-lift">
          <path d={k.karstFar} fill="#7d3566" />
          <path d={k.karstNear} fill="#55235a" />
        </g>
      </Layer>
      <Layer depth={0.45} d={2}>
        <g className="andaman-lift">
          <path d={k.shore} fill="#35164a" />
          <WatArun transform="translate(350 442) scale(0.88)" />
        </g>
      </Layer>
      <Layer depth={0.65} d={3}>
        <g className="andaman-lift">
          <path d={k.sea} fill="#1f8a92" />
          <g className="glint" stroke="#ffdc85" strokeWidth="6" strokeLinecap="round" fill="none">
            <path d={k.reflection} />
          </g>
          <path d={k.ripples} stroke="#8fd6d0" strokeWidth="3.5" strokeLinecap="round" fill="none" opacity="0.6" />
        </g>
      </Layer>
      <Layer depth={0.85} d={4} className="overflow-visible">
        <g className="andaman-lift">
          <path d={k.swell} fill="#146a78" />
          <g className="sail-in">
            <g className="drift">
              <Longtail transform="translate(455 540) scale(1.05)" />
            </g>
          </g>
          <g className="drift drift-slow">
            <Longtail transform="translate(870 482) scale(0.42)" />
          </g>
        </g>
      </Layer>
    </>
  );
}
