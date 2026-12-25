import { cloudPath, ridgePath, rnd, teaRows } from "../shapes";
import { Layer, Sun } from "./Layer";

/** Kolukkumalai: sunrise over a cloud bed, Meesapulimala ahead, tea rows in front. */
export default function TeaScene() {
  const rows = teaRows({ y: 470, rows: 5, seed: 5, gap: 30 });
  return (
    <>
      <Sun cx={720} cy={300} r={78} core="#fff3b0" halo="#ffe27a" />
      <Layer depth={0.15} d={0}>
        <path d={ridgePath({ y: 330, amp: 50, seed: 61, bumps: 3 })} fill="#c98879" />
        {/* Meesapulimala: the tall peak in front of the sunrise */}
        <path d="M430 345 L560 205 L600 240 L640 215 L790 345Z" fill="#a8645d" />
        <path d="M560 205 L583 232 L571 229 L560 243 L548 228Z" fill="#f6d9c4" />
      </Layer>
      <Layer depth={0.3} d={1}>
        <g className="drift">
          {Array.from({ length: 13 }, (_, i) => (
            <path key={i} d={cloudPath(-160 + i * 120 + rnd(3, i) * 40, 352 + (i % 3) * 14, 0.9 + rnd(4, i) * 0.5)} fill="#fff" />
          ))}
        </g>
        <rect x="-60" y="372" width="1320" height="240" fill="#fff" />
        <g className="drift drift-slow">
          {Array.from({ length: 10 }, (_, i) => (
            <path key={"b" + i} d={cloudPath(-120 + i * 140 + rnd(6, i) * 50, 392, 0.7 + rnd(7, i) * 0.4)} fill="#fdf3ea" />
          ))}
        </g>
      </Layer>
      <Layer depth={0.55} d={2}>
        <path d={ridgePath({ y: 450, amp: 60, seed: 12, bumps: 3 })} fill="#3f7c64" />
        <path d={ridgePath({ y: 468, amp: 44, seed: 17, bumps: 5 })} fill="#2f6b55" />
      </Layer>
      <Layer depth={0.9} d={3}>
        {rows.map((r, i) => (
          <path key={i} d={r.d} fill={r.dark ? "#17603f" : "#1e7a52"} />
        ))}
      </Layer>
    </>
  );
}
