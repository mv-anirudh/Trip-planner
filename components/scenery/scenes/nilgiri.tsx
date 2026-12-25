import { GhatCar, PedalSwan } from "../Nilgiri";
import { cloudPath, teaRows } from "../shapes";
import { nilgiriShapes } from "../shapes/nilgiri";
import { Layer, Sun } from "./Layer";

/**
 * Ooty: a misty morning in the Nilgiris. Blue-green ranges, the hill the Coonoor ghat winds up with cars
 * climbing it hairpin by hairpin, pines along its foot, and Emerald Lake with pedal swans in front of the tea.
 */
export default function NilgiriScene() {
  const k = nilgiriShapes();
  return (
    <>
      <Sun cx={300} cy={235} r={40} core="#fff6cf" halo="#fde9a0" />
      <Layer depth={0.15} d={0}>
        <path d={k.far} fill="#8fbfae" />
        <g className="drift drift-slow" fill="#f4faf3" opacity="0.55">
          <path d={cloudPath(250, 372, 1.1)} />
          <path d={cloudPath(900, 330, 0.9)} />
        </g>
      </Layer>
      <Layer depth={0.3} d={1}>
        <path d={k.mid} fill="#5fa08a" />
        <g className="drift" fill="#f4faf3" opacity="0.5">
          <path d={cloudPath(640, 446, 1.2)} />
          <path d={cloudPath(80, 440, 0.8)} />
        </g>
      </Layer>
      <Layer depth={0.5} d={2}>
        <path d={k.hill} fill="#2f7c5e" />
        {k.terraces.map((d, i) => <path key={i} d={d} fill="none" stroke="#3f9972" strokeWidth="18" strokeLinecap="round" opacity="0.55" />)}
        <path d={k.road} fill="none" stroke="#17483a" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
        <path d={k.road} fill="none" stroke="#e9d9ae" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        <path d={k.road} fill="none" stroke="#b79a5c" strokeWidth="1.6" strokeDasharray="7 9" opacity="0.8" />
        <GhatCar f={0.12} body="#c8512a" />
        <GhatCar f={0.5} body="#2f6fd0" />
        <GhatCar f={0.83} body="#ffd43b" />
      </Layer>
      <Layer depth={0.7} d={3}>
        <path d={k.pines.ridge} fill="#1d5a45" />
        {k.pines.trees.map((t, i) => <path key={i} d={t.d} fill="#1d5a45" />)}
      </Layer>
      <Layer depth={0.85} d={4}>
        <path d={k.lake} fill="#2f9e8c" />
        <g className="glint" stroke="#c7efe2" strokeWidth="4" strokeLinecap="round" opacity="0.7">
          <path d={k.glint} />
        </g>
        <g className="drift drift-slow"><PedalSwan transform="translate(250 560) scale(1.1)" /></g>
        <PedalSwan transform="translate(110 588) scale(0.9)" body="#ffd43b" />
        <path d={k.bank} fill="#17603f" />
        {teaRows({ y: 588, rows: 3, seed: 9, gap: 26, x0: 520 }).map((r, i) => <path key={i} d={r.d} fill={r.dark ? "#124c33" : "#1a6b45"} />)}
        <path d={k.left} fill="#124c33" />
      </Layer>
    </>
  );
}
