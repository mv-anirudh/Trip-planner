import { LagoonBoat, Palm, PassengerShip } from "../Lakshadweep";
import { cloudPath } from "../shapes";
import { lakshadweepShapes } from "../shapes/lakshadweep";
import { Layer, Sun } from "./Layer";

/**
 * Lakshadweep at sunrise: the sun coming up behind the passenger ship on the open sea, a sand islet with
 * swaying palms inside the reef, the lagoon in clear turquoise with coral heads showing and a tour boat in front.
 */
export default function LakshadweepScene() {
  const k = lakshadweepShapes();
  return (
    <>
      <div className="laksh-sun absolute inset-0">
        <Sun cx={500} cy={392} r={46} core="#fff3c4" halo="#ffd9a0" />
      </div>
      <Layer depth={0.1} d={0} className="overflow-visible">
        <g className="laksh-lift drift drift-slow" fill="#ffe9d2" opacity="0.55">
          <path d={cloudPath(220, 300, 1.2)} />
          <path d={cloudPath(980, 250, 1)} />
          <path d={cloudPath(640, 330, 0.8)} />
        </g>
      </Layer>
      <Layer depth={0.3} d={1} className="overflow-visible">
        <g className="laksh-lift">
          <path d={k.sea} fill="#1f95ad" />
          <g className="laksh-aside">
            <path d={k.glint} stroke="#ffe1a8" strokeWidth="6" strokeLinecap="round" fill="none" className="glint" />
            <g className="drift drift-slow">
              <PassengerShip transform="translate(470 410) scale(0.46)" />
            </g>
          </g>
        </g>
      </Layer>
      <Layer depth={0.55} d={2} className="overflow-visible">
        <g className="laksh-lift">
          <path d={k.lagoon} fill="#46cfc4" />
          <path d={k.coral} fill="#1f9d98" opacity="0.65" />
          <path d={k.reef} stroke="#fff" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.85" />
          <g className="laksh-aside">
            <path d={k.shallows} fill="#a6f0de" />
            <path d={k.islet} fill="#f6e6bf" />
            <Palm transform="translate(584 502)" h={150} lean={-1} />
            <Palm transform="translate(662 504)" h={124} />
            <Palm transform="translate(738 506)" h={150} lean={-1} />
            <Palm transform="translate(802 514)" h={98} />
          </g>
        </g>
      </Layer>
      <Layer depth={0.85} d={3} className="overflow-visible">
        <g className="laksh-lift">
          <path d={k.ripples} stroke="#e6fbff" strokeWidth="3.5" strokeLinecap="round" fill="none" opacity="0.6" className="glint" />
          <g className="laksh-aside">
            <g className="sail-in">
              <g className="drift">
                <LagoonBoat transform="translate(470 568) scale(0.9)" />
              </g>
            </g>
          </g>
          <path d={k.swell} fill="#128aa3" />
        </g>
      </Layer>
    </>
  );
}
