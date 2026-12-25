import { ridgePath } from "../shapes";
import { Layer, Sun } from "./Layer";

/** Home: the logo's world, big. Green hills, a palm and the dotted orange route to a red pin. */
export default function HomeScene() {
  return (
    <>
      <Sun cx={860} cy={250} r={62} core="#f2a33a" halo="#f6c27a" />
      <Layer depth={0.2} d={0}>
        <path d={ridgePath({ y: 380, amp: 70, seed: 3, bumps: 3 })} fill="#7fb08f" />
      </Layer>
      <Layer depth={0.45} d={1} className="overflow-visible">
        <path d={ridgePath({ y: 450, amp: 70, seed: 9, bumps: 3 })} fill="#2a8a5f" />
        {/* palm */}
        <g transform="translate(765 458) scale(0.62)">
          <path d="M-8 0 Q-2 -120 18 -260 L30 -258 Q10 -120 8 0Z" fill="#165e3f" />
          <g transform="translate(24,-262)">
            {[-150, -110, -60, -20, 20, 60].map((a, i) => (
              <path key={i} d="M0 0 Q60 -26 130 10 Q60 -6 0 6Z" fill="#165e3f" transform={`rotate(${a})`} />
            ))}
          </g>
        </g>
      </Layer>
      <Layer depth={0.8} d={2}>
        <path d={ridgePath({ y: 520, amp: 46, seed: 14, bumps: 2 })} fill="#1e7a52" />
        <path className="route-dots" d="M150 590 C 260 520, 420 560, 520 500 S 760 430, 905 410" fill="none" stroke="#f2a33a" strokeWidth="9" strokeLinecap="round" strokeDasharray="0.1 22" />
        <g transform="translate(905 404)">
          <path d="M0 0 C-14 -18 -26 -32 -26 -50 a26 26 0 0 1 52 0 C26 -32 14 -18 0 0Z" fill="#e2452f" />
          <circle cy="-50" r="10" fill="#f7eed6" />
        </g>
      </Layer>
    </>
  );
}
