import { ridgePath, rnd, snowRange } from "../shapes";
import { Layer, Sun, VB } from "./Layer";

/** Spiti: navy winter sky, stars, snow ranges and falling snow. */
export default function SnowScene() {
  const far = snowRange({ y: 360, amp: 210, seed: 4, n: 5, cap: 0.5 });
  const mid = snowRange({ y: 450, amp: 150, seed: 7, n: 6, cap: 0.42 });
  return (
    <>
      <div className="absolute inset-0" aria-hidden="true">
        <svg viewBox={VB} preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full">
          {Array.from({ length: 46 }, (_, i) => (
            <circle key={i} cx={rnd(7, i) * 1200} cy={rnd(9, i) * 260} r={1 + rnd(3, i) * 1.8} fill="#fff" opacity={0.35 + rnd(5, i) * 0.5} />
          ))}
        </svg>
      </div>
      <Sun cx={800} cy={190} r={40} core="#f3f6ff" halo="#9db8e6" />
      <Layer depth={0.2} d={0}>
        <path d={far.d} fill="#5b6f93" />
        {far.caps.map((c, i) => <path key={i} d={c} fill="#eaf2ff" />)}
      </Layer>
      <Layer depth={0.5} d={1}>
        <path d={mid.d} fill="#41557b" />
        {mid.caps.map((c, i) => <path key={i} d={c} fill="#dbe8fa" />)}
      </Layer>
      <Layer depth={0.85} d={2}>
        <path d={ridgePath({ y: 520, amp: 36, seed: 21, bumps: 3 })} fill="#eef4fb" />
        <path d={ridgePath({ y: 548, amp: 22, seed: 23, bumps: 4 })} fill="#d9e5f3" />
      </Layer>
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <svg viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" className="snowfall absolute inset-x-0 -top-full h-[200%] w-full">
          {Array.from({ length: 70 }, (_, i) => (
            <circle key={i} cx={rnd(11, i) * 1200} cy={rnd(13, i) * 600} r={1.6 + rnd(17, i) * 3} fill="#fff" opacity={0.75} />
          ))}
        </svg>
      </div>
    </>
  );
}
