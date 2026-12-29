import { monasteryShapes } from "./shapes/tawang";

/** Tawang Monastery at dusk, the middle of its ridge top at (0, 0). The windows glow; `still` keeps them steady. */
export function TawangMonastery({ transform, still = false }: { transform: string; still?: boolean }) {
  return (
    <g transform={transform}>
      {monasteryShapes().map((r, i) => (
        <g key={i}>
          <path d={r.walls} fill="#f7ead8" />
          <path d={r.shade} fill="#d3b9bd" />
          <path d={r.bands} fill="#8f2b2c" />
          <path d={r.roofs} fill="#e9a92f" />
          <path d={r.snow} fill="#fbfdff" />
          <path d={r.dark} fill="#4a3350" />
          <path d={r.lit} fill="#d9822b" />
          <path className={still ? undefined : "glint"} d={r.lit} fill="#ff9f2e" />
          {/* a gilded victory banner on the prayer hall: a banded drum under a domed cap */}
          {i === 0 && <path d="M-13,-168 L-11,-186 Q-4,-198 3,-186 L5,-168Z" fill="#e9a92f" />}
        </g>
      ))}
    </g>
  );
}

/** The cab from Guwahati, roof loaded with bags under snow, chains on its tyres, wheels on the road at (0, 0), facing right. */
export function HillCab({ transform }: { transform: string }) {
  return (
    <g transform={transform}>
      <path d="M62,-26 L176,-44 V0Z" fill="#ffe27a" opacity="0.32" />
      <ellipse cx="0" cy="1" rx="72" ry="4" fill="#26304f" opacity="0.35" />
      <path d="M-40,-62 h26 v-13 h-22 q-4,0 -4,4Z M-12,-62 h24 v-16 h-24Z" fill="#e2452f" />
      <path d="M-12,-78 h24 v16 h-24Z" fill="#2f8fd0" />
      <path d="M-42,-74 Q-30,-84 -13,-78 Q2,-90 14,-77 Q2,-74 -12,-76 Q-28,-70 -42,-74Z" fill="#fff" />
      <path d="M-46,-60 H20" stroke="#1d1b18" strokeWidth="3" strokeLinecap="round" />
      <path d="M-64,-12 V-40 L-54,-57 H18 Q24,-57 28,-52 L40,-37 L58,-33 Q64,-31 64,-24 V-12Z" fill="#fffaee" />
      <path d="M-64,-24 H64 V-12 H-64Z" fill="#f0b93a" />
      <path d="M-53,-38 L-46,-52 H-24 V-38Z M-19,-38 V-52 H4 V-38Z M9,-38 V-52 H18 L31,-38Z" fill="#26375c" />
      <rect x="58" y="-31" width="6" height="7" rx="2" fill="#ffe27a" />
      <rect x="-64" y="-36" width="4" height="9" rx="1.5" fill="#e2452f" />
      {[-38, 38].map((x) => (
        <g key={x}>
          <circle cx={x} cy="-11" r="13" fill="#1d1b18" />
          <circle cx={x} cy="-11" r="11.5" fill="none" stroke="#c9d6e8" strokeWidth="2.5" strokeDasharray="3 3.4" />
          <circle cx={x} cy="-11" r="5" fill="#c9d6e8" />
        </g>
      ))}
    </g>
  );
}
