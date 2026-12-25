import { Plane } from "../Andaman";
import { IslandShip, RainTree } from "../Radhanagar";
import { cloudPath } from "../shapes";
import { radhanagarShapes } from "../shapes/radhanagar";
import { Layer, VB } from "./Layer";

/**
 * The Andamans on a clear day: the ship from Chennai coming in past a rainforest headland, the flight home
 * overhead, a turquoise bay with coral showing and Radhanagar's white sand and tall trees in front.
 */
export default function RadhanagarScene() {
  const k = radhanagarShapes();
  return (
    <>
      <div className="absolute inset-0" aria-hidden="true">
        <svg viewBox={VB} preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full overflow-visible">
          <Plane />
        </svg>
      </div>
      <Layer depth={0.1} d={0} className="overflow-visible">
        <g className="radha-lift drift drift-slow" fill="#fff" opacity="0.7">
          <path d={cloudPath(250, 350, 1.1)} />
          <path d={cloudPath(690, 330, 0.8)} />
          <path d={cloudPath(1050, 345, 1.2)} />
        </g>
      </Layer>
      <Layer depth={0.3} d={1} className="overflow-visible">
        <g className="radha-lift">
          <path d={k.farIsles} fill="#4f9aa0" />
          <path d={k.sea} fill="#1679ad" />
          <path d={k.ripples} stroke="#bfeaf2" strokeWidth="3.5" strokeLinecap="round" fill="none" opacity="0.55" className="glint" />
          <g className="radha-aside">
            <path d={k.headBack} fill="#1e7a52" />
            <path d={k.headFront} fill="#165e3f" />
            <path d={k.headSand} fill="#fbeecb" />
          </g>
        </g>
      </Layer>
      <Layer depth={0.5} d={2} className="overflow-visible">
        <g className="radha-lift">
          <path d={k.bay} fill="#2fbcc4" />
          <path d={k.coral} fill="#1b929c" opacity="0.6" />
          <g className="radha-ship">
            <g className="sail-in">
              <g className="drift drift-slow">
                <IslandShip transform="translate(536 458) scale(0.52)" />
              </g>
            </g>
          </g>
        </g>
      </Layer>
      <Layer depth={0.7} d={3} className="overflow-visible">
        <g className="radha-lift">
          <path d={k.shallows} fill="#93e6da" />
          <path d={k.beach} fill="#fbeecb" />
          <path d={k.foam} stroke="#fff" strokeWidth="8" strokeLinecap="round" fill="none" className="glint" />
          <path d={k.dune} fill="#f1dba6" />
          <g className="radha-aside">
            <RainTree transform="translate(716 596)" h={196} />
            <RainTree transform="translate(806 588)" h={236} />
            <RainTree transform="translate(900 594)" h={184} />
          </g>
        </g>
      </Layer>
    </>
  );
}
