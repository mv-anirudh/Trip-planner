import { Homestay } from "../Homestay";
import { forestRidge, ridgePath, rnd, snowRange } from "../shapes";
import { Layer, Sun, VB } from "./Layer";

/**
 * Jibhi: a winter evening. Snow on the Shoja ridges, a deodar forest, a waterfall,
 * a kath-kuni homestay with its windows lit, the river in front and a light snowfall.
 */
export default function PineScene() {
  const far = snowRange({ y: 330, amp: 170, seed: 31, n: 5, cap: 0.55 });
  const back = forestRidge({ y: 400, amp: 46, seed: 37, trees: 22, hMin: 46, hMax: 78 });
  const front = forestRidge({ y: 470, amp: 40, seed: 43, trees: 13, hMin: 96, hMax: 150 });
  return (
    <>
      <div className="absolute inset-0" aria-hidden="true">
        <svg viewBox={VB} preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full">
          {Array.from({ length: 28 }, (_, i) => (
            <circle key={i} cx={rnd(19, i) * 1200} cy={rnd(23, i) * 220} r={0.9 + rnd(29, i) * 1.5} fill="#fff" opacity={0.3 + rnd(31, i) * 0.45} />
          ))}
        </svg>
      </div>
      <Sun cx={960} cy={175} r={34} core="#fff6dc" halo="#ffe9a8" />
      <Layer depth={0.15} d={0}>
        <path d={far.d} fill="#5f8790" />
        {far.caps.map((c, i) => <path key={i} d={c} fill="#eef5f6" />)}
      </Layer>
      <Layer depth={0.35} d={1}>
        <path d={back.ridge} fill="#2c5a50" />
        {back.trees.map((t, i) => (
          <g key={i}>
            <path d={t.d} fill="#2c5a50" />
            {t.caps.map((c, k) => <path key={k} d={c} fill="#dfeceb" />)}
          </g>
        ))}
      </Layer>
      <Layer depth={0.55} d={2}>
        <path d={front.ridge} fill="#173d34" />
        {front.trees.map((t, i) => (
          <g key={i}>
            <path d={t.d} fill="#173d34" />
            {t.caps.map((c, k) => <path key={k} d={c} fill="#eaf3f2" />)}
          </g>
        ))}
        {/* Jibhi waterfall, falling out of the forest on the left */}
        <path d="M206 430 C214 460 200 488 212 520 L238 520 C228 488 240 458 230 430Z" fill="#cfe9f2" />
        <path d="M216 446 C220 470 212 492 220 516" stroke="#fff" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.85" />
      </Layer>
      <Layer depth={0.75} d={3}>
        <Homestay transform="translate(830 512) scale(0.82)" />
      </Layer>
      <Layer depth={0.9} d={4}>
        {/* snow bank, then the river, then the near bank */}
        <path d={ridgePath({ y: 512, amp: 14, seed: 47, bumps: 2 })} fill="#e9f1f2" />
        <path d="M-60 548 C180 526 420 566 640 540 S1020 526 1260 546 L1260 600 L-60 600Z" fill="#4f93ad" />
        <path d="M-60 560 C200 544 420 578 640 556 S1020 544 1260 560" stroke="#9fd3ea" strokeWidth="6" fill="none" />
        <g className="drift" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.8">
          {Array.from({ length: 9 }, (_, i) => (
            <path key={i} d={`M${40 + i * 135 + rnd(53, i) * 40} ${566 + (i % 2) * 10}h${30 + rnd(59, i) * 26}`} />
          ))}
        </g>
        <path d={ridgePath({ y: 590, amp: 10, seed: 61, bumps: 3 })} fill="#f4f8fa" />
      </Layer>
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <svg viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" className="snowfall snowfall-soft absolute inset-x-0 -top-full h-[200%] w-full">
          {Array.from({ length: 36 }, (_, i) => (
            <circle key={i} cx={rnd(67, i) * 1200} cy={rnd(71, i) * 600} r={1.4 + rnd(73, i) * 2.4} fill="#fff" opacity={0.7} />
          ))}
        </svg>
      </div>
    </>
  );
}
