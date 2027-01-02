import { Canopy, DamTop, Elephant, FRONT_TONES, GaviBus, HILL_TONES, Hornbill, KakkiDam } from "../Gavi";
import { cloudPath } from "../shapes";
import { gaviShapes } from "../shapes/gavi";
import { Layer, Sun } from "./Layer";

/**
 * Gavi at first light: the KSRTC bus crosses the Kakki dam from one forest to the other, mist hangs over the
 * reservoir, a hornbill goes by and an elephant family stands at the stream below.
 */
export default function GaviScene() {
  const k = gaviShapes();
  return (
    <>
      <div className="gavi-sun absolute inset-0">
        <Sun cx={690} cy={330} r={34} core="#fff6cf" halo="#ffe6a6" />
      </div>
      <Layer depth={0.12} d={0} className="overflow-visible">
        <g className="gavi-lift">
          <path d={k.far} fill="#6fa08a" />
          <g className="drift drift-slow" fill="#fff4dc" opacity="0.55">
            <path d={cloudPath(470, 372, 0.8)} />
            <path d={cloudPath(980, 356, 1)} />
          </g>
          <path d={k.mid} fill="#3f7f67" />
        </g>
      </Layer>
      <Layer depth={0.3} d={1} className="overflow-visible">
        <g className="gavi-lift">
          <path d={k.water} fill="#63b4bf" />
          <g className="gavi-aside">
            <path d={k.ripples} stroke="#fff0c9" strokeWidth="3.5" strokeLinecap="round" fill="none" className="glint" />
            <g className="drift" fill="#fff8e8" opacity="0.5"><path d={cloudPath(560, 420, 0.7)} /></g>
            <g className="drift drift-slow"><Hornbill transform="translate(520 318) scale(0.8)" /></g>
          </g>
        </g>
      </Layer>
      <Layer depth={0.5} d={2} className="overflow-visible">
        <g className="gavi-lift">
          <g className="gavi-aside">
            <KakkiDam k={k} />
            <g className="taxi-run"><GaviBus transform="translate(604 473)" /></g>
            <DamTop k={k} />
            <path d={k.left} fill="#1b5f42" />
            <path d={k.right} fill="#1b5f42" />
            <Canopy t={k.leftTrees} tones={HILL_TONES} />
            <Canopy t={k.rightTrees} tones={HILL_TONES} />
          </g>
        </g>
      </Layer>
      <Layer depth={0.7} d={3} className="overflow-visible">
        <g className="gavi-lift">
          <path d={k.grass} fill="#6fa550" />
          <path d={k.grassLight} fill="#86b85a" />
          <g className="gavi-aside">
            <path d={k.stream} fill="#63b4bf" />
            <g className="gavi-herd">
              <Elephant transform="translate(752 742) scale(0.92)" tusks />
              <Elephant transform="translate(852 752) scale(0.5)" />
            </g>
            <Elephant transform="translate(394 744) scale(-0.8 0.8)" />
          </g>
        </g>
      </Layer>
      <Layer depth={0.9} d={4} className="overflow-visible">
        <g className="gavi-lift">
          <path d={k.frontFill} fill="#0f4532" />
          <Canopy t={k.front} tones={FRONT_TONES} />
        </g>
      </Layer>
    </>
  );
}
