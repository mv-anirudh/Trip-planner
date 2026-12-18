/**
 * Lakshadweep pieces: the government passenger ship from Kochi, a coconut palm and the lagoon tour boat.
 * Each is drawn around its own origin and placed with `transform`.
 */

/**
 * The passenger ship, facing right, waterline centre at (0, 0): a white superstructure on a navy hull,
 * a red funnel, a mast with a flag and a row of lit portholes. Its bow throws a white wave.
 */
export function PassengerShip({ transform, still = false }: { transform: string; still?: boolean }) {
  return (
    <g transform={transform}>
      <g className={still ? undefined : "bob"}>
        <path d="M-132,-32 H122 L146,-32 Q138,-4 106,0 H-112 Q-130,-6 -132,-32Z" fill="#1d4f86" />
        <path d="M-130,-22 H140" stroke="#e2452f" strokeWidth="4" />
        <path d="M-100,-32 V-54 H78 V-32Z" fill="#fffaee" />
        <path d="M-22,-54 V-74 H52 V-54Z" fill="#f4f1e8" />
        <path d="M-12,-66 h14 v8 h-14Z M10,-66 h14 v8 h-14Z M32,-66 h14 v8 h-14Z" fill="#2f4a6e" />
        <path d="M-70,-54 V-82 H-46 V-54Z" fill="#e2452f" />
        <path d="M-70,-72 H-46" stroke="#1d1b18" strokeWidth="4" />
        <path d="M34,-74 V-102" stroke="#1d1b18" strokeWidth="2.5" />
        <path d="M34,-102 L56,-96 L34,-90Z" fill="#2f9e63" />
        <g fill="#ffd43b">
          {Array.from({ length: 12 }, (_, i) => (
            <circle key={i} cx={-88 + i * 14.5} cy="-42" r="2.6" />
          ))}
        </g>
        <path d="M146,-32 Q158,-14 176,-6 M138,-14 Q152,-4 168,2" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" fill="none" opacity="0.9" />
      </g>
    </g>
  );
}

/** A coconut palm with base centre at (0, 0). The crown sways from its foot unless `still`. */
export function Palm({ transform, h = 150, lean = 1, still = false }: { transform: string; h?: number; lean?: 1 | -1; still?: boolean }) {
  const x1 = 16 * lean, y1 = -h;
  const frond = (deg: number, len: number) => {
    const a = (deg * Math.PI) / 180;
    const c = Math.cos(a) * lean, s = Math.sin(a);
    const tip: [number, number] = [x1 + len * c, y1 + len * s + len * 0.34];
    const ctl: [number, number] = [x1 + len * 0.55 * c, y1 + len * 0.55 * s - len * 0.2];
    const back: [number, number] = [ctl[0], ctl[1] + 11];
    return `M${x1},${y1} Q${ctl[0].toFixed(1)},${ctl[1].toFixed(1)} ${tip[0].toFixed(1)},${tip[1].toFixed(1)} Q${back[0].toFixed(1)},${back[1].toFixed(1)} ${x1},${y1 + 5}Z`;
  };
  const fronds = [-165, -135, -105, -75, -45, -15, 12].map((deg, i) => frond(deg, 62 + (i % 3) * 8));
  return (
    <g transform={transform}>
      <path d={`M0,0 C${6 * lean},${-h * 0.35} ${-4 * lean},${-h * 0.7} ${x1},${y1}`} stroke="#6b4a2e" strokeWidth="7" strokeLinecap="round" fill="none" />
      <g className={still ? undefined : "sway"}>
        <path d={fronds.join(" ")} fill="#1f7a4d" />
        <path d={fronds.filter((_, i) => i % 2 === 0).join(" ")} fill="#2f9e63" opacity="0.7" />
        <circle cx={x1 - 4} cy={y1 + 6} r="4.5" fill="#5a3d22" />
        <circle cx={x1 + 5} cy={y1 + 7} r="4.5" fill="#5a3d22" />
      </g>
    </g>
  );
}

/**
 * The lagoon tour boat, facing right, waterline centre at (0, 0): a white hull with a blue band, a yellow canopy
 * and two travellers. It rocks gently unless `still`.
 */
export function LagoonBoat({ transform, still = false }: { transform: string; still?: boolean }) {
  return (
    <g transform={transform}>
      <g className={still ? undefined : "bob"}>
        <g className={still ? undefined : "glint"} stroke="#e6fbff" strokeWidth="3" strokeLinecap="round" fill="none">
          <path d="M-70,10 h26 M-52,18 h40 M44,12 h22" />
        </g>
        <path d="M-52,-22 V-44 M30,-22 V-44" stroke="#1d1b18" strokeWidth="3" />
        <path d="M-60,-42 Q-10,-56 40,-42 V-36 Q-10,-48 -60,-36Z" fill="#ffd43b" />
        <circle cx="-26" cy="-30" r="6" fill="#c98b62" />
        <path d="M-35,-16 q9,-18 18,0Z" fill="#e2452f" />
        <circle cx="0" cy="-30" r="6" fill="#a8694a" />
        <path d="M-9,-16 q9,-18 18,0Z" fill="#2f6fd0" />
        <path d="M-72,-18 H62 Q80,-18 92,-30 L96,-24 Q86,-2 58,2 H-54 Q-70,0 -72,-18Z" fill="#fffaee" />
        <path d="M-70,-9 H80" stroke="#2f6fd0" strokeWidth="5" strokeLinecap="round" />
      </g>
    </g>
  );
}
