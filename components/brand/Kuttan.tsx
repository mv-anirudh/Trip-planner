/** Kuttan, the traveller from the reels, as a static SVG (same drawing as Traveller2D). */
const SKIN = "#b97a52", SKIN_D = "#9c6442", TEE = "#f2b134", OVER = "#2f6f73", OVER_D = "#255a5e";
const PANTS = "#2e3a55", PANTS_D = "#232d44", CAP = "#efe9dc", BRIM = "#2f6f73", PACK = "#d4573b", HAIR = "#1b1512";

function Arm({ sx, sy, a1, a2, side, className }: { sx: number; sy: number; a1: number; a2: number; side: 1 | -1; className?: string }) {
  return (
    <g className={className} style={{ transformOrigin: `${sx}px ${sy}px` }}>
      <g transform={`translate(${sx},${sy}) rotate(${a1 * side})`}>
        <rect x={-17} y={-6} width={34} height={92} rx={17} fill={OVER} />
        <rect x={-17} y={70} width={34} height={14} rx={6} fill={OVER_D} />
        <g transform={`translate(0,82) rotate(${a2 * side})`}>
          <rect x={-12} y={-4} width={24} height={78} rx={12} fill={SKIN} />
          <circle cx={0} cy={78} r={15} fill={SKIN} />
        </g>
      </g>
    </g>
  );
}

export function Kuttan({ pose = "wave", className = "", title }: { pose?: "wave" | "idle"; className?: string; title?: string }) {
  // left arm raised outward for a wave (rotation sign flips for the left side)
  const L: [number, number] = pose === "wave" ? [-150, -25] : [12, -8];
  return (
    <svg viewBox="0 20 300 610" className={className} role={title ? "img" : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      <ellipse cx={150} cy={610} rx={95} ry={14} fill="rgba(0,0,0,0.18)" />
      <rect x={72} y={250} width={156} height={180} rx={34} fill={PACK} />
      <rect x={108} y={410} width={42} height={172} rx={14} fill={PANTS} />
      <path d="M100 578 H156 Q164 578 164 590 V604 H96 V590 Q96 578 100 578Z" fill="#f7f7f4" />
      <rect x={96} y={600} width={68} height={8} rx={3} fill="#d9573b" />
      <rect x={152} y={410} width={42} height={172} rx={14} fill={PANTS_D} />
      <path d="M146 578 H202 Q210 578 210 590 V604 H142 V590 Q142 578 146 578Z" fill="#f7f7f4" />
      <rect x={142} y={600} width={68} height={8} rx={3} fill="#d9573b" />
      <rect x={92} y={238} width={116} height={190} rx={40} fill={TEE} />
      <path d="M92 270 Q92 238 124 238 L136 238 L130 428 L104 428 Q92 428 92 410 Z" fill={OVER} />
      <path d="M208 270 Q208 238 176 238 L164 238 L170 428 L196 428 Q208 428 208 410 Z" fill={OVER} />
      <rect x={110} y={244} width={10} height={130} rx={4} fill="#262a30" />
      <rect x={180} y={244} width={10} height={130} rx={4} fill="#262a30" />
      <rect x={128} y={340} width={46} height={30} rx={7} fill="#2a2c31" />
      <circle cx={151} cy={355} r={10} fill="#4a4d55" stroke="#9aa" strokeWidth={2} />
      <Arm sx={96} sy={262} a1={L[0]} a2={L[1]} side={-1} className={pose === "wave" ? "kuttan-wave" : undefined} />
      <Arm sx={204} sy={262} a1={12} a2={-8} side={1} />
      <rect x={136} y={210} width={28} height={36} rx={10} fill={SKIN_D} />
      <circle cx={92} cy={152} r={16} fill={SKIN_D} />
      <circle cx={208} cy={152} r={16} fill={SKIN_D} />
      <circle cx={150} cy={145} r={66} fill={SKIN} />
      <path d="M88 132 Q86 112 98 102 L104 140 Z" fill={HAIR} />
      <path d="M212 132 Q214 112 202 102 L196 140 Z" fill={HAIR} />
      <path d="M84 118 Q88 62 150 60 Q212 62 216 118 Z" fill={CAP} />
      <path d="M150 60 V118" stroke="#ddd5c4" strokeWidth={3} />
      <path d="M80 118 Q150 100 226 118 Q240 124 234 132 Q150 116 78 130 Q70 124 80 118Z" fill={BRIM} />
      <circle cx={150} cy={60} r={6} fill={BRIM} />
      <rect x={110} y={134} width={28} height={7} rx={3} fill={HAIR} transform="rotate(4,124,137)" />
      <rect x={162} y={134} width={28} height={7} rx={3} fill={HAIR} transform="rotate(-4,176,137)" />
      <ellipse cx={124} cy={158} rx={13} ry={15} fill="#fff" />
      <ellipse cx={176} cy={158} rx={13} ry={15} fill="#fff" />
      <circle cx={126} cy={160} r={7.5} fill="#2a1a10" />
      <circle cx={178} cy={160} r={7.5} fill="#2a1a10" />
      <circle cx={128} cy={157} r={2.5} fill="#fff" />
      <circle cx={180} cy={157} r={2.5} fill="#fff" />
      <ellipse cx={150} cy={176} rx={9} ry={7} fill={SKIN_D} />
      <ellipse cx={108} cy={182} rx={11} ry={7} fill="#e0907a" opacity={0.5} />
      <ellipse cx={192} cy={182} rx={11} ry={7} fill="#e0907a" opacity={0.5} />
      <path d="M134 192 Q150 206 166 192" stroke="#5a2418" strokeWidth={5} fill="none" strokeLinecap="round" />
    </svg>
  );
}
