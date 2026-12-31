import { CliffWalkers, Dolphin, FiveBeaches } from "../Gokarna";
import { LagoonBoat, Palm } from "../Lakshadweep";
import { cloudPath } from "../shapes";
import { gokarnaShapes } from "../shapes/gokarna";
import { Layer, Sun } from "./Layer";

/**
 * Gokarna just after sunrise: two walkers on the cliff above Paradise Beach, with all five coves ahead of them,
 * the temple at the far end, a boat heading for Om and a dolphin off Dolphin Point.
 */
export default function GokarnaScene() {
  const k = gokarnaShapes();
  return (
    <>
      <div className="gok-sun absolute inset-0">
        <Sun cx={790} cy={362} r={30} core="#fff3c9" halo="#ffe2a0" />
      </div>
      <Layer depth={0.1} d={0} className="overflow-visible">
        <g className="gok-lift">
          <g className="drift drift-slow" fill="#ffe9d2" opacity="0.6">
            <path d={cloudPath(640, 344, 0.5)} />
            <path d={cloudPath(960, 330, 0.7)} />
            <path d={cloudPath(1120, 350, 0.6)} />
          </g>
        </g>
      </Layer>
      <Layer depth={0.3} d={1} className="overflow-visible">
        <g className="gok-lift">
          <path d={k.sea} fill="#1b7196" />
          <path d={k.seaNear} fill="#1f86a6" />
          <g className="gok-aside">
            <path d={k.ripples} stroke="#d6f1ee" strokeWidth="3.5" strokeLinecap="round" fill="none" opacity="0.55" className="glint" />
            <svg x="380" y="380" width="180" height="116" viewBox="380 380 180 116">
              <g className="dolphin-leap"><Dolphin transform="translate(474 458) scale(0.6)" /></g>
            </svg>
            <path d="M428,497 h30 M486,497 h34" stroke="#eafaf6" strokeWidth="3.5" strokeLinecap="round" opacity="0.8" />
          </g>
        </g>
      </Layer>
      <Layer depth={0.5} d={2} className="overflow-visible">
        <g className="gok-lift">
          <g className="gok-aside">
            <FiveBeaches k={k} />
            <LagoonBoat transform="translate(474 588) scale(-0.52 0.52)" />
          </g>
        </g>
      </Layer>
      <Layer depth={0.7} d={3} className="overflow-visible">
        <g className="gok-lift">
          <g className="gok-aside">
            <Palm transform="translate(772 660)" h={128} lean={-1} />
            <Palm transform="translate(846 654)" h={158} />
            <path d={k.front} fill="#2f7d4c" />
            <path d={k.frontRed} fill="#a94a31" />
            <path d={k.path} fill="#cf7650" />
            <path d={k.grass} stroke="#8cc26a" strokeWidth="3" strokeLinecap="round" fill="none" />
            <CliffWalkers transform="translate(656 682)" />
          </g>
        </g>
      </Layer>
    </>
  );
}
