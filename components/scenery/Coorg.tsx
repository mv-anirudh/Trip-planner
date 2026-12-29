import { rnd } from "./shapes";

/** An open hill jeep with friends in the back, side view, facing right, wheels on the road at (0, 0). */
export function HillJeep({ transform, still = false }: { transform: string; still?: boolean }) {
  const friends = [
    { x: -46, shirt: "#ffd43b", hair: "#1d1b18" },
    { x: -24, shirt: "#fffaee", hair: "#e2452f" },
    { x: 10, shirt: "#2f8fd0", hair: "#1d1b18" },
  ];
  return (
    <g transform={transform}>
      <ellipse cx="0" cy="2" rx="84" ry="5" fill="#2a120c" opacity="0.35" />
      <path d="M76,-36 L168,-54 V-8Z" fill="#ffe27a" opacity="0.3" />
      <g className={still ? undefined : "bob"}>
        {/* spare wheel */}
        <rect x="-79" y="-48" width="9" height="28" rx="4.5" fill="#1d1b18" />
        {/* the friends, holding on */}
        {friends.map((f) => (
          <g key={f.x}>
            <path d={`M${f.x - 9},-40 V-60 Q${f.x - 8},-69 ${f.x},-69 Q${f.x + 8},-69 ${f.x + 9},-60 V-40Z`} fill={f.shirt} />
            <circle cx={f.x + 1} cy="-78" r="8" fill="#b9784f" />
            <path d={`M${f.x - 7.5},-77 Q${f.x - 8},-88 ${f.x + 2},-87.5 Q${f.x + 9},-86 ${f.x + 8.5},-80 Q${f.x + 1},-83 ${f.x - 7.5},-77Z`} fill={f.hair} />
          </g>
        ))}
        {/* roll cage, canvas top and windscreen */}
        <path d="M-66,-42 V-96 M-8,-42 V-97 M30,-42 L20,-97" stroke="#1d1b18" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M-73,-95 Q-72,-104 -62,-104 H14 Q24,-104 26,-95Z" fill="#e9d3a0" />
        {/* body, wing and bumper */}
        <path d="M-70,-16 V-44 H34 L40,-42 H70 Q77,-42 77,-34 V-16Z" fill="#2f6b45" />
        <path d="M-70,-44 H34 V-37 H-70Z" fill="#fff3d0" />
        <path d="M8,-37 V-18 H30 V-37" stroke="#1f4a31" strokeWidth="2.5" fill="none" />
        <path d="M-70,-16 H80 V-11 H-70Z" fill="#1d1b18" />
        <circle cx="74" cy="-33" r="4.5" fill="#fff6d6" />
        <path d="M-66,-15 A20,20 0 0 1 -28,-15Z M28,-15 A20,20 0 0 1 66,-15Z" fill="#1f4a31" />
      </g>
      {[-47, 47].map((x) => (
        <g key={x}>
          <circle cx={x} cy="-14" r="15" fill="#1d1b18" />
          <circle cx={x} cy="-14" r="7" fill="#e9d3a0" />
          <circle cx={x} cy="-14" r="2.5" fill="#1d1b18" />
        </g>
      ))}
    </g>
  );
}

/** People at the viewpoint watching the sun come up, feet at (0, 0), with the jeep they came in. */
export function SunriseWatchers({ transform }: { transform: string }) {
  return (
    <g transform={transform}>
      {[["#e2452f", 0, 1], ["#ffd43b", 13, 0.9], ["#fffaee", -15, 0.95]].map(([c, x, s]) => (
        <g key={x} transform={`translate(${x} 0) scale(${s})`}>
          <path d="M-2.5,0 V-10 M2.5,0 V-10" stroke="#1d1b18" strokeWidth="3" strokeLinecap="round" />
          <path d="M-5,-9 V-18 Q-5,-23 0,-23 Q5,-23 5,-18 V-9Z" fill={c as string} />
          <circle cx="0" cy="-27.5" r="4.2" fill="#1d1b18" />
        </g>
      ))}
      <g transform="translate(48 6)">
        <path d="M-17,-5 V-15 H8 L10,-13 H18 V-5Z" fill="#2f6b45" />
        <path d="M-17,-25 H6 V-22 H-17Z M-16,-22 h2 v8 h-2Z M3,-22 h2 v8 h-2Z" fill="#e9d3a0" />
        <circle cx="-10" cy="-4" r="4.5" fill="#1d1b18" />
        <circle cx="11" cy="-4" r="4.5" fill="#1d1b18" />
      </g>
    </g>
  );
}

/** A coffee branch growing up from (0, 0): paired glossy leaves, with ripe red cherries packed at each joint. */
export function CoffeeBranch({ transform, joints = 4, seed = 1, still = false }: { transform: string; joints?: number; seed?: number; still?: boolean }) {
  return (
    <g transform={transform}>
      <g className={still ? undefined : "sway"} style={{ animationDelay: `${-seed * 0.7}s` }}>
        <path d={`M0,0 Q6,${-joints * 14} 0,${-joints * 30 - 6}`} stroke="#5a3a22" strokeWidth="5" strokeLinecap="round" fill="none" />
        {Array.from({ length: joints }, (_, i) => {
          const y = -22 - i * 30, s = 1.08 - i * 0.12;
          return (
            <g key={i} transform={`translate(2 ${y}) scale(${s})`}>
              {[-1, 1].map((side) => (
                <g key={side} transform={`scale(${side} 1) rotate(${-14 - rnd(seed, i + side + 2) * 16})`}>
                  <path d="M2,0 C16,-22 44,-22 66,-2 C46,12 18,14 2,0Z" fill={(i + side) % 3 ? "#1f6b45" : "#2b8052"} />
                  <path d="M6,-1 Q34,-8 58,-3" stroke="#69ab74" strokeWidth="1.8" strokeLinecap="round" fill="none" />
                </g>
              ))}
              {[[-9, 2], [9, 1], [0, 7], [-5, -7], [6, -7]].map(([x, cy], k) => (
                <circle key={k} cx={x} cy={cy} r="6.5" fill={rnd(seed + 9, i * 5 + k) > 0.8 ? "#f2a33a" : k % 2 ? "#e2452f" : "#c22f22"} />
              ))}
            </g>
          );
        })}
      </g>
    </g>
  );
}
