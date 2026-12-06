/**
 * A Boudhanath-style stupa: a white dome on stepped terraces, the gilded tower with the watching eyes
 * and a spire, and strings of prayer flags. Drawn with its base centre at (0, 0); place it with `transform`.
 */
const FLAGS = ["#2f6fd0", "#fffaee", "#e2452f", "#2f9e63", "#ffd43b"];

export function Stupa({ transform }: { transform: string }) {
  const string = (side: 1 | -1) =>
    Array.from({ length: 10 }, (_, i) => {
      const t = (i + 0.5) / 10;
      const x = side * (6 + 130 * t);
      const y = -134 + 104 * t + Math.sin(t * Math.PI) * 14;
      return <path key={`${side}${i}`} d={`M${x - 7},${y} h14 l-7,16Z`} fill={FLAGS[i % 5]} />;
    });
  return (
    <g transform={transform}>
      <path d="M0,-134 Q-70,-100 -136,-30 M0,-134 Q70,-100 136,-30" stroke="#5a2f1b" strokeWidth="2" fill="none" />
      {string(1)}
      {string(-1)}
      <rect x="-64" y="-12" width="128" height="12" fill="#e9d9c3" />
      <rect x="-52" y="-24" width="104" height="12" fill="#f4e6d6" />
      <path d="M-44,-24 A44,44 0 0 1 44,-24Z" fill="#fffaee" />
      <rect x="-15" y="-96" width="30" height="24" fill="#e0a82e" />
      <circle cx="-6" cy="-86" r="2.6" fill="#1d1b18" />
      <circle cx="6" cy="-86" r="2.6" fill="#1d1b18" />
      <path d="M0,-84 v6" stroke="#1d1b18" strokeWidth="2" strokeLinecap="round" />
      <path d="M-10,-96 L0,-134 L10,-96Z" fill="#e0a82e" />
    </g>
  );
}

/** A Phewa Lake rowing boat, drawn with its waterline centre at (0, 0). */
export function Dhoni({ transform }: { transform: string }) {
  return (
    <g transform={transform}>
      <path d="M-34,-10 H34 L24,4 H-24Z" fill="#e2452f" />
      <path d="M-34,-10 H34" stroke="#ffd43b" strokeWidth="3" />
      <path d="M0,-10 V-34 L16,-14Z" fill="#fffaee" />
    </g>
  );
}
