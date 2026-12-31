import { gokarnaShapes, templeShapes } from "./shapes/gokarna";

type Coast = ReturnType<typeof gokarnaShapes>;

/** Which headland stands in front of each cove (Om's far bay has only a rock between it and the near one). */
const HEAD_AFTER: (number | null)[] = [0, 1, null, 2, 3, null];

/** The land behind each beach, paler with distance. */
const GROVES = ["#9dba86", "#8fb276", "#82aa66", "#82aa66", "#74a05a", "#659650"];

/** The five beaches and their red headlands, painted far to near. */
export function FiveBeaches({ k }: { k: Coast }) {
  return (
    <>
      {k.coves.map((c, i) => {
        const h = HEAD_AFTER[i] === null ? null : k.heads[HEAD_AFTER[i]!];
        return (
          <g key={i}>
            <path d={c.shallows} fill="#57c2bd" />
            <path d={c.foam} fill="#fff" />
            <path d={c.sand} fill="#f6dba6" />
            <path d={c.grove} fill={GROVES[i]} />
            {i === 0 && <TempleTower transform="translate(676 408) scale(0.8)" />}
            {i === 2 && <path d={k.omRock} fill="#8f4630" />}
            {h && (
              <>
                <path d={h.hill} fill={h.green} />
                <path d={h.cliff} fill={h.red} />
                <path d={h.rocks} fill={h.red} />
              </>
            )}
          </g>
        );
      })}
    </>
  );
}

/** Mahabaleshwar Temple's white tower behind Main Beach, foot at (0, 0). */
export function TempleTower({ transform }: { transform: string }) {
  return (
    <g transform={transform}>
      <path d={templeShapes.tower} fill="#fffaee" />
      <path d={templeShapes.dome} fill="#f2a33a" />
      <path d={templeShapes.flag} fill="#e2452f" stroke="#e2452f" strokeWidth="1.4" />
    </g>
  );
}

/** A dolphin at the top of its leap, facing left, its middle at (0, 0). */
export function Dolphin({ transform }: { transform: string }) {
  return (
    <g transform={transform}>
      <path d="M-46,10 Q-40,2 -32,-3 Q-14,-20 10,-15 Q30,-10 42,8 Q52,8 58,16 Q48,15 42,18 Q42,26 34,31 Q34,20 34,13 Q20,2 4,3 Q-14,3 -30,9 Q-38,13 -46,10Z" fill="#35506b" />
      <path d="M-46,10 Q-38,13 -30,9 Q-14,3 4,3 Q-12,-3 -30,2 Q-40,5 -46,10Z" fill="#c3d3dc" />
      <path d="M2,-16 Q12,-28 20,-28 Q17,-19 20,-12Z" fill="#35506b" />
      <path d="M-14,2 Q-12,14 -2,20 Q-1,10 -4,2Z" fill="#294058" />
      <circle cx="-31" cy="-1" r="1.6" fill="#14202c" />
    </g>
  );
}

/** Two walkers with day packs, seen from behind on the cliff path, feet at (0, 0). */
export function CliffWalkers({ transform }: { transform: string }) {
  return (
    <g transform={transform}>
      <ellipse cx="2" cy="0" rx="30" ry="3.5" fill="#1d1b18" opacity="0.28" />
      {([["#ffd43b", "#1e6f9e", "#2b1d18", -14, 0], ["#fffaee", "#e2452f", "#ffd43b", 14, -5]] as const).map(([shirt, bag, hat, x, y]) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <path d="M-4,0 V-20 M4,-3 V-20" stroke="#26375c" strokeWidth="6" strokeLinecap="round" />
          <path d="M-8,-18 V-38 Q-8,-44 0,-44 T8,-38 V-18Z" fill={shirt} />
          <path d="M-8,-36 L-13,-22 M8,-36 L13,-22" stroke={shirt} strokeWidth="4.5" strokeLinecap="round" />
          <path d="M-6,-21 V-37 Q0,-43 6,-37 V-21 Q0,-18 -6,-21Z" fill={bag} />
          <path d="M-6,-29 H6" stroke="#fff" strokeWidth="1.6" opacity="0.7" />
          <circle cx="0" cy="-51" r="6.4" fill={hat} />
          {hat === "#ffd43b" && <path d="M-9,-50 H9" stroke={hat} strokeWidth="3" strokeLinecap="round" />}
        </g>
      ))}
    </g>
  );
}
