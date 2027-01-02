import type { gaviShapes } from "./shapes/gavi";

type Shapes = ReturnType<typeof gaviShapes>;
type Trees = Shapes["front"];

/** The KSRTC ordinary bus, side view, heading right, wheels on the road at (0, 0). Kuttan has the window seat. */
export function GaviBus({ transform, still = false }: { transform: string; still?: boolean }) {
  return (
    <g transform={transform}>
      <ellipse cx="0" cy="1" rx="72" ry="4" fill="#0b2b22" opacity="0.3" />
      <g className={still ? undefined : "plod"}>
        <path d="M64,-24 L118,-30 V-6Z" fill="#ffe9a0" opacity="0.45" />
        <path d="M-68,-9 V-56 Q-68,-63 -61,-63 H56 Q64,-63 66,-54 L69,-30 V-9Z" fill="#c62f20" />
        <path d="M-68,-30 V-56 Q-68,-63 -61,-63 H56 Q64,-63 66,-54 L69,-30Z" fill="#f9dc92" />
        <path d="M-64,-63 Q-62,-68 -56,-68 H50 Q56,-68 58,-63Z" fill="#fff3d0" />
        <path d="M-61,-55 h17 v17 h-17Z M-40,-55 h17 v17 h-17Z M-19,-55 h17 v17 h-17Z M2,-55 h17 v17 H2Z M23,-55 h15 v17 h-15Z" fill="#3b2c28" />
        <path d="M48,-55 H59 Q61,-55 61.500,-52 L64,-36 H48Z" fill="#bfe5ee" />
        <path d="M41,-55 V-11" stroke="#a8802f" strokeWidth="2" />
        <path d="M-68,-26 H69" stroke="#f9dc92" strokeWidth="3" />
        {/* Kuttan at the window: white cap, mustard tee */}
        <path d="M5,-38 Q6,-43 11,-43 Q16,-43 17,-38Z" fill="#f2b134" />
        <circle cx="11" cy="-47" r="4.800" fill="#b97a52" />
        <path d="M6,-48 Q6.500,-53.500 11,-53.500 Q15.500,-53.500 16,-49 L19,-48.400Z" fill="#fffaee" />
        {/* another traveller */}
        <path d="M-37,-38 Q-36,-43 -31,-43 Q-27,-43 -26,-38Z" fill="#2f8fd0" />
        <circle cx="-31.500" cy="-47" r="4.500" fill="#8f5a3c" />
        <path d="M-36.500,-47 Q-36,-52.500 -31,-52.500 Q-27,-52 -27,-48.500Z" fill="#1b1512" />
        <circle cx="66.500" cy="-22" r="3" fill="#fff6d6" />
      </g>
      {[-42, 42].map((x) => (
        <g key={x}>
          <circle cx={x} cy="-9" r="10.500" fill="#1d1b18" />
          <circle cx={x} cy="-9" r="4.500" fill="#c9d3d1" />
        </g>
      ))}
    </g>
  );
}

/** A wild elephant, side view, facing left, feet at (0, 0). */
export function Elephant({ transform, tusks = false }: { transform: string; tusks?: boolean }) {
  return (
    <g transform={transform}>
      <ellipse cx="0" cy="1" rx="66" ry="6" fill="#12402b" opacity="0.35" />
      <path d="M-30,-44 h18 V0 h-18Z M30,-44 h18 V0 h-18Z" fill="#4c575a" />
      <path d="M56,-72 Q68,-56 62,-34" stroke="#5f6b6e" strokeWidth="4" strokeLinecap="round" fill="none" />
      <path d="M-44,-62 C-46,-94 -18,-106 8,-104 C42,-102 62,-84 60,-52 L58,0 H38 L36,-34 H-22 L-24,0 H-44Z" fill="#6f7c80" />
      <path d="M-20,-98 C8,-108 46,-98 54,-68 C36,-86 6,-90 -20,-98Z" fill="#8b989b" />
      <g className="sway">
        <path d="M-36,-98 C-58,-112 -82,-98 -82,-76 C-84,-58 -80,-42 -86,-22 C-88,-12 -98,-14 -98,-20 C-102,-20 -102,-4 -88,-4 C-74,-6 -74,-30 -68,-48 C-58,-44 -42,-50 -36,-62Z" fill="#6f7c80" />
        {tusks && <path d="M-70,-52 Q-88,-46 -96,-54" stroke="#fffaee" strokeWidth="5" strokeLinecap="round" fill="none" />}
        <circle cx="-66" cy="-76" r="2.800" fill="#1d1b18" />
        <path d="M-50,-94 C-30,-104 -14,-88 -18,-66 C-20,-50 -34,-46 -42,-58 C-50,-68 -54,-80 -50,-94Z" fill="#59656a" />
      </g>
    </g>
  );
}

/** A great hornbill in flight, heading left. */
export function Hornbill({ transform }: { transform: string }) {
  return (
    <g transform={transform}>
      <path d="M22,-3 L58,-9 L60,5 L22,5Z" fill="#fffaee" />
      <path d="M46,-7.200 L52,-8.200 V5 H46Z" fill="#1d1b18" />
      <path d="M-20,2 Q0,-12 26,-2 Q10,12 -20,2Z" fill="#1d1b18" />
      <path d="M-18,3 Q-30,-8 -40,-2 Q-36,6 -18,6Z" fill="#f2dc92" />
      <path d="M-37,-4 Q-52,-6 -62,7 Q-48,4 -37,3Z" fill="#f2a33a" />
      <path d="M-34,-6 Q-44,-13 -52,-5 L-37,-3Z" fill="#ffd43b" />
      <circle cx="-34" cy="-1" r="1.600" fill="#1d1b18" />
      <path d="M-6,-3 C-2,-34 18,-50 44,-54 C36,-40 30,-18 16,-2Z" fill="#1d1b18" />
      <path d="M2,-20 C10,-34 24,-42 39,-46 L35,-38 C22,-34 12,-26 5,-12Z" fill="#fffaee" />
    </g>
  );
}

export function Canopy({ t, tones }: { t: Trees; tones: [string, string, string] }) {
  return (
    <>
      <path d={t.base} fill={tones[0]} />
      <path d={t.mid} fill={tones[1]} />
      <path d={t.lit} fill={tones[2]} />
    </>
  );
}

/** The dam itself, without the bus. */
export function KakkiDam({ k }: { k: Shapes }) {
  return (
    <>
      <path d={k.dam} fill="#e6dcc2" />
      <path d={k.damShade} fill="#cdbf9f" />
      <path d={k.joints} stroke="#ad9f80" strokeWidth="3" fill="none" />
      <path d={k.stains} stroke="#8d9a80" strokeWidth="6" strokeLinecap="round" opacity="0.45" fill="none" />
    </>
  );
}

/** The road along the top, drawn over the bus's wheels. */
export function DamTop({ k }: { k: Shapes }) {
  return (
    <>
      <path d={k.posts} stroke="#fffaee" strokeWidth="3.500" />
      <path d={k.rail} stroke="#fffaee" strokeWidth="3" />
      <path d={k.deck} fill="#fff6e0" />
    </>
  );
}

export const HILL_TONES: [string, string, string] = ["#1b5f42", "#237349", "#4b9a55"];
export const FRONT_TONES: [string, string, string] = ["#0f4532", "#16543a", "#2a7a4a"];
