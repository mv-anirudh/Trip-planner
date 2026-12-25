/**
 * Two friends on a motorbike, side view, facing right, wheels on the road at (0, 0). The bags are strapped on
 * behind; the wheels are plain discs, so the bike can slide along a road without the spokes looking frozen.
 */
export function RiderBike({ transform, still = false }: { transform: string; still?: boolean }) {
  return (
    <g transform={transform}>
      <ellipse cx="0" cy="2" rx="56" ry="4.5" fill="#0b2b22" opacity="0.3" />
      <path d="M48,-40 L112,-52 V-12Z" fill="#ffe27a" opacity="0.28" />
      <g className={still ? undefined : "bob"}>
        {/* bags */}
        <path d="M-58,-52 h22 v20 h-22Z" fill="#e2452f" />
        <path d="M-58,-45 h22" stroke="#fff3d0" strokeWidth="2.5" />
        {/* frame, engine, tank, seat */}
        <path d="M-34,-15 L-22,-32 H20 L36,-15 M20,-32 L32,-48" stroke="#1d1b18" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M-14,-30 H14 L10,-12 H-10Z" fill="#6f7a80" />
        <path d="M-10,-14 H-44" stroke="#c9d3d1" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M-2,-34 Q2,-48 18,-46 Q28,-43 27,-34Z" fill="#ffd43b" />
        <path d="M-46,-39 Q-20,-44 0,-38 V-33 H-42Z" fill="#1d1b18" />
        <circle cx="36" cy="-42" r="5.5" fill="#fff6d6" />
        {/* the friend behind */}
        <path d="M-26,-40 L-8,-34 L-14,-15" stroke="#2f4a6e" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M-35,-40 Q-38,-66 -25,-68 Q-13,-68 -15,-40Z" fill="#2f8fd0" />
        <path d="M-24,-61 L-6,-52" stroke="#2f8fd0" strokeWidth="6.5" strokeLinecap="round" />
        <circle cx="-23" cy="-78" r="10" fill="#fffaee" />
        <path d="M-20,-81 H-12.5 Q-12,-75 -15,-73 H-21Z" fill="#1d1b18" />
        {/* the rider */}
        <path d="M-3,-41 L15,-34 L8,-15" stroke="#1f2f3a" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M-11,-41 Q-10,-68 4,-70 Q15,-68 10,-41Z" fill="#c8512a" />
        <path d="M6,-62 L20,-53 L32,-52" stroke="#c8512a" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <circle cx="8" cy="-81" r="10.5" fill="#1d1b18" />
        <path d="M11,-84 H19 Q19.500,-78 16,-76 H10Z" fill="#bfe5ee" />
      </g>
      {[-36, 36].map((x) => (
        <g key={x}>
          <circle cx={x} cy="-14" r="14" fill="#1d1b18" />
          <circle cx={x} cy="-14" r="8" fill="#8b979b" />
          <circle cx={x} cy="-14" r="3" fill="#1d1b18" />
        </g>
      ))}
    </g>
  );
}
