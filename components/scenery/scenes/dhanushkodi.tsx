import { BeachedBoat, ChurchRuin, EndPillar, RoadFriends, SeaTrain } from "../Dhanushkodi";
import { cloudPath } from "../shapes";
import { dhanushkodiShapes } from "../shapes/dhanushkodi";
import { Layer, Sun } from "./Layer";

/**
 * Dhanushkodi: the train from Kerala crosses the Pamban bridge on the horizon, and a single road runs out along the
 * sand between two seas, past the church the 1964 cyclone left, until it stops at a pillar.
 */
export default function DhanushkodiScene() {
  const k = dhanushkodiShapes();
  return (
    <>
      <div className="dhanu-sun absolute inset-0">
        <Sun cx={680} cy={262} r={30} core="#fff8de" halo="#fff0bd" />
      </div>
      <Layer depth={0.1} d={0} className="overflow-visible">
        <g className="dhanu-lift drift drift-slow" fill="#fff6e2" opacity="0.75">
          <path d={cloudPath(330, 338, 0.7)} />
          <path d={cloudPath(720, 330, 0.55)} />
          <path d={cloudPath(1010, 322, 0.8)} />
        </g>
      </Layer>
      <Layer depth={0.3} d={1} className="overflow-visible">
        <g className="dhanu-lift">
          <path d={k.sea} fill="#11708f" />
          <g className="dhanu-aside">
            <g className="pamban-run"><SeaTrain transform="translate(660 367)" /></g>
            <path d={k.piers} fill="#d9c7a4" />
            <path d={k.deck} fill="#f3e6c8" />
            <path d={k.girder} fill="none" stroke="#5c7480" strokeWidth="3" strokeLinejoin="round" />
            <path d={k.towers} fill="#5c7480" />
          </g>
        </g>
      </Layer>
      <Layer depth={0.5} d={2} className="overflow-visible">
        <g className="dhanu-lift">
          <path d={k.seaNear} fill="#168fa6" />
          <path d={k.ripples} stroke="#d2f3ee" strokeWidth="3.5" strokeLinecap="round" fill="none" opacity="0.55" className="glint" />
        </g>
      </Layer>
      <Layer depth={0.7} d={3} className="overflow-visible">
        <g className="dhanu-lift">
          <g className="dhanu-aside">
            <path d={k.shallows} fill="#5cc9c4" />
            <path d={k.foam} fill="#fff" className="glint" />
            <path d={k.sand} fill="#f4dca8" />
            <path d={k.circle} fill="#4c5563" />
            <path d={k.road} fill="#4c5563" />
            <path d={k.dashes} fill="#ffd43b" />
            <EndPillar transform="translate(600 453)" />
            <BeachedBoat transform="translate(494 536) scale(0.82)" />
            <ChurchRuin transform="translate(710 538)" />
            <RoadFriends transform="translate(600 520)" />
          </g>
        </g>
      </Layer>
    </>
  );
}
