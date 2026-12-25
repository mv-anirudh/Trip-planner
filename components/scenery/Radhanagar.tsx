/**
 * Andaman pieces: the white and blue ship from Chennai and a tall rainforest tree.
 * Each is drawn around its own origin and placed with `transform`.
 */

/** The Chennai to Port Blair ship, facing right, waterline centre at (0, 0). It rocks gently unless `still`. */
export function IslandShip({ transform, still = false }: { transform: string; still?: boolean }) {
  return (
    <g transform={transform}>
      <path d="M-160,-3 H-300 M-172,6 H-250 M-150,12 H-206" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity="0.75" fill="none" />
      <g className={still ? undefined : "bob"}>
        <path d="M-150,-40 H158 Q148,-10 122,2 H-136 Q-148,-4 -150,-40Z" fill="#fffaee" />
        <path d="M-150,-20 H151 Q142,-6 122,2 H-136 Q-147,-2 -150,-20Z" fill="#1c4fa3" />
        <path d="M-134,-40 V-62 H92 L108,-40Z" fill="#f1efe6" />
        <path d="M-112,-62 V-82 H78 L88,-62Z" fill="#fffaee" />
        <path d="M26,-82 V-100 H70 L78,-82Z" fill="#f1efe6" />
        <path d="M34,-95 H66 L70,-87 H34Z" fill="#23415f" />
        <path d="M-74,-82 L-68,-114 H-38 L-34,-82Z" fill="#1c4fa3" />
        <path d="M-69,-106 H-37" stroke="#ffd43b" strokeWidth="5" />
        <path d="M52,-100 V-130 M42,-120 H62" stroke="#23415f" strokeWidth="3" strokeLinecap="round" />
        <path d="M-22,-70 h26 q-2,9 -8,9 h-11 q-6,0 -7,-9Z M-104,-70 h26 q-2,9 -8,9 h-11 q-6,0 -7,-9Z" fill="#f2793a" />
        <path d="M-124,-51 H92 M14,-72 H74" stroke="#23415f" strokeWidth="5" strokeDasharray="7 8" />
        <path d="M158,-36 Q166,-12 188,-2 M146,-12 Q160,0 180,4" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    </g>
  );
}

/** A tall Andaman rainforest tree, foot at (0, 0): a pale straight trunk and a layered crown that sways unless `still`. */
export function RainTree({ transform, h = 190, still = false }: { transform: string; h?: number; still?: boolean }) {
  return (
    <g transform={transform}>
      <path d={`M-13,2 Q-5,-14 -4,${-h * 0.4} L-3,${-h} H4 L5,${-h * 0.4} Q7,-14 16,2Z`} fill="#8a6a4c" />
      <path d={`M0,${-h * 0.62} L-26,${-h * 0.82} M2,${-h * 0.7} L30,${-h * 0.88}`} stroke="#8a6a4c" strokeWidth="5" strokeLinecap="round" />
      {/* the sway sets its own CSS transform, so the crown is placed by this outer group */}
      <g transform={`translate(0 ${-h})`}>
      <g className={still ? undefined : "sway"}>
        <path d="M-62,30 a22,22 0 0 1 8,-40 a30,30 0 0 1 46,-26 a32,32 0 0 1 52,16 a24,24 0 0 1 22,44 q-30,14 -58,6 q-36,14 -70,0Z" fill="#12573c" />
        <path d="M-46,10 a18,18 0 0 1 10,-26 a24,24 0 0 1 38,-14 a26,26 0 0 1 38,14 a16,16 0 0 1 10,24 q-24,-10 -46,0 q-26,-10 -50,2Z" fill="#2c8a55" />
      </g>
      </g>
    </g>
  );
}
