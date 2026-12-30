import { churchShapes, pillarShapes } from "./shapes/dhanushkodi";

/** The roofless church left standing after the 1964 cyclone, the middle of its foot at (0, 0). */
export function ChurchRuin({ transform }: { transform: string }) {
  return (
    <g transform={transform}>
      <ellipse cx="14" cy="2" rx="76" ry="5" fill="#a97c45" opacity="0.4" />
      <path d={churchShapes.side} fill="#8c6a57" />
      <path d={churchShapes.front} fill="#c79a78" />
      <path d={churchShapes.frontShade} fill="#a87c60" />
      <path d={churchShapes.openings} fill="#4d3a37" />
      <path d="M-40,-16 h11 M-38,-34 h8 M4,-30 h9 M2,-64 h7 M5,-12 h12" stroke="#a87c60" strokeWidth="3" strokeLinecap="round" />
      <path d={churchShapes.rubble} fill="#a87c60" />
    </g>
  );
}

/** The pillar at Arichal Munai where the road stops, its foot at (0, 0). */
export function EndPillar({ transform }: { transform: string }) {
  return (
    <g transform={transform}>
      <path d={pillarShapes.steps} fill="#e8d3a6" />
      <path d={pillarShapes.shaft} fill="#fff6e2" />
      <path d={pillarShapes.shade} fill="#dcc08f" />
      <path d={pillarShapes.capital} fill="#d99a35" />
    </g>
  );
}

/** The train from Kerala, engine in front, wheels on the deck at y = 0, facing right. */
export function SeaTrain({ transform }: { transform: string }) {
  return (
    <g transform={transform}>
      {[-3, -2, -1, 0].map((i) => (
        <g key={i} transform={`translate(${i * 66} 0)`}>
          <path d="M-62,-3 V-19 Q-62,-23 -58,-23 H-4 Q0,-23 0,-19 V-3Z" fill="#c8372d" />
          <path d="M-62,-7 H0 V-3 H-62Z" fill="#6f7780" />
          <path d="M-54,-18 h8 v6 h-8Z M-42,-18 h8 v6 h-8Z M-30,-18 h8 v6 h-8Z M-18,-18 h8 v6 h-8Z" fill="#ffe9b8" />
          <path d="M0,-6 h5" stroke="#2b2622" strokeWidth="3" />
        </g>
      ))}
      <path d="M5,-3 V-22 H50 Q58,-21 62,-10 V-3Z" fill="#fffaee" />
      <path d="M5,-11 H61 L62,-6 V-3 H5Z" fill="#1c4fa3" />
      <path d="M46,-19 H51 Q55,-18 57,-12 H46Z" fill="#23415f" />
    </g>
  );
}

/** Two friends walking to the end of the road, seen from behind, feet at (0, 0). */
export function RoadFriends({ transform }: { transform: string }) {
  return (
    <g transform={transform}>
      <ellipse cx="0" cy="0" rx="20" ry="2.5" fill="#1d1b18" opacity="0.3" />
      {[["#ffd43b", "#e2452f", -9], ["#fffaee", "#1e7a52", 9]].map(([shirt, bag, x]) => (
        <g key={x} transform={`translate(${x} 0)`}>
          <path d="M-3,0 V-14 M3,-1 V-14" stroke="#26375c" strokeWidth="4.4" strokeLinecap="round" />
          <path d="M-6,-13 V-27 Q-6,-31 0,-31 T6,-27 V-13Z" fill={shirt as string} />
          <path d="M-4,-16 V-26 Q0,-30 4,-26 V-16Z" fill={bag as string} />
          <circle cx="0" cy="-36" r="4.6" fill="#2b1d18" />
        </g>
      ))}
    </g>
  );
}

/** A fishing boat pulled up on the sand, keel at (0, 0). */
export function BeachedBoat({ transform }: { transform: string }) {
  return (
    <g transform={transform}>
      <ellipse cx="0" cy="1" rx="46" ry="3.5" fill="#a97c45" opacity="0.4" />
      <path d="M-50,-21 Q-28,-13 0,-13 T52,-25 Q42,-3 26,0 H-28 Q-44,-4 -50,-21Z" fill="#1c6fa8" />
      <path d="M-50,-21 Q-28,-13 0,-13 T52,-25 L50,-19 Q26,-8 0,-8 T-47,-15Z" fill="#ffd43b" />
      <path d="M-14,-13 V-32 M-14,-32 L14,-14" stroke="#6b4a34" strokeWidth="2.5" strokeLinecap="round" />
    </g>
  );
}
