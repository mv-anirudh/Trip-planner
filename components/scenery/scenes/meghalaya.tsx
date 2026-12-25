import { DawkiBoat, FallMist, FallStreaks, Fern, Rain, RootBridge } from "../Meghalaya";
import { cloudPath, rnd } from "../shapes";
import { meghalayaShapes } from "../shapes/meghalaya";
import { Layer, Sun } from "./Layer";

/**
 * Sohra in the clouds: rain slanting through the mist, a waterfall pouring down the gorge wall, trekkers crossing
 * the Nongriat double-decker root bridge in both directions, and a boat floating on the Umngot's glass-clear water.
 */
export default function MeghalayaScene() {
  const k = meghalayaShapes();
  const dim = (r: number, i: number) => 0.9 + rnd(r, i) * 0.5;
  return (
    <>
      <div className="megh-sun absolute inset-0">
        <Sun cx={790} cy={226} r={44} core="#fff6d6" halo="#d6f1d0" />
      </div>
      <Layer depth={0.15} d={0} className="overflow-visible">
        <g className="meghalaya-lift">
          <path d={k.far} fill="#7fb8a6" />
          <g className="drift drift-slow">
            {Array.from({ length: 9 }, (_, i) => (
              <path key={i} d={cloudPath(-140 + i * 170 + rnd(511, i) * 50, 438 + (i % 3) * 16, dim(513, i))} fill="#fff" opacity="0.6" />
            ))}
          </g>
        </g>
      </Layer>
      <Layer depth={0.35} d={1} className="overflow-visible">
        <g className="meghalaya-lift">
          <path d={k.mid} fill="#4a9a7f" />
          <g className="drift">
            {Array.from({ length: 8 }, (_, i) => (
              <path key={i} d={cloudPath(-100 + i * 190 + rnd(517, i) * 60, 500 + (i % 2) * 14, dim(519, i))} fill="#fff" opacity="0.5" />
            ))}
          </g>
        </g>
      </Layer>
      <Layer depth={0.5} d={2} className="overflow-visible">
        <g className="meghalaya-lift">
          <g className="meghalaya-aside">
            <path d={k.wall} fill="#1f5a50" />
            <path d={k.wallShade} fill="#17463f" />
            <path d="M600,330 L612,430 L596,520 M668,300 L676,380 M880,300 L872,400 L884,500 M960,330 L952,430" stroke="#17463f" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.8" />
            {k.lip.map((c, i) => <circle key={i} cx={c.x} cy={c.y} r={c.r} fill={i % 3 ? "#2f8a5f" : "#3aa56a"} />)}
            <path d={k.fall} fill="#f4fbfb" opacity="0.93" />
            <FallStreaks lines={k.fallLines} />
            <FallMist cx={770} cy={546} />
          </g>
        </g>
      </Layer>
      <Layer depth={0.65} d={3} className="overflow-visible">
        <g className="meghalaya-lift">
          <g className="meghalaya-aside">
            <path d={k.bankL} fill="#143d33" />
            <path d={k.bankR} fill="#143d33" />
            <path d={k.trunkL} fill="#5a4636" />
            <path d={k.trunkR} fill="#5a4636" />
            {k.canopyL.map(([x, y, r], i) => <circle key={"l" + i} cx={x} cy={y} r={r} fill={i % 2 ? "#2a8a52" : "#1f7a4a"} />)}
            {k.canopyR.map(([x, y, r], i) => <circle key={"r" + i} cx={x} cy={y} r={r} fill={i % 2 ? "#2a8a52" : "#1f7a4a"} />)}
            <RootBridge transform="translate(574 478)" />
          </g>
        </g>
      </Layer>
      <Layer depth={0.85} d={4} className="overflow-visible">
        <g className="meghalaya-lift">
          <path d={k.river} fill="#3dbfb4" />
          <path d={k.bed} fill="#2a9a95" />
          <g fill="none" stroke="#a8eee4" strokeWidth="3" strokeLinecap="round">
            {Array.from({ length: 14 }, (_, i) => (
              <path key={i} className="glint" style={{ animationDelay: `${-i * 0.7}s` }} d={`M${-20 + i * 96 + rnd(521, i) * 30},${572 + (i % 3) * 10} h${22 + rnd(523, i) * 22}`} />
            ))}
          </g>
          <g className="meghalaya-aside">
            <DawkiBoat transform="translate(690 574)" />
          </g>
          <Fern x={40} y={640} h={132} phase={0} />
          <Fern x={128} y={650} h={84} phase={2} flip />
          <Fern x={1170} y={640} h={124} phase={1} flip />
          <Fern x={1080} y={652} h={78} phase={3} />
        </g>
      </Layer>
      <Layer depth={0.95} d={5} className="overflow-visible">
        <Rain />
      </Layer>
    </>
  );
}
