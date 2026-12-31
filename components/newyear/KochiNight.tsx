import type { CSSProperties } from "react";

/**
 * Fort Kochi on New Year's Eve: Chinese fishing nets against the last light, a crowd on the sand and the
 * Pappanji wearing the old year. He stands until midnight, then burns. The middle 480 units hold
 * everything a phone shows; the rest is for wide screens.
 */

const NIGHT = "#0c0d26";

function Net({ x, y, s, flip = false }: { x: number; y: number; s: number; flip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} fill="none" stroke={NIGHT} strokeLinecap="round">
      <path d="M0 0 34 -118 68 0M12 -40H56" strokeWidth={7} />
      <path d="M34 -118 150 -168M34 -118-46 -84" strokeWidth={6} />
      <path d="M150 -168 98 -64M150 -168 214 -70M150 -168 122 -86M150 -168 190 -88" strokeWidth={3.5} />
      <path d="M98 -64Q156 -8 214 -70M98 -64Q152 -40 214 -70M122 -86Q156 -44 190 -88M112 -52 126 -88M136 -38 144 -72M160 -34 160 -66M186 -44 176 -76" strokeWidth={1.8} />
      <path d="M-46 -84v34M-34 -89v30" strokeWidth={2} />
      <circle cx={-46} cy={-46} r={7} fill={NIGHT} stroke="none" />
      <circle cx={-34} cy={-56} r={6} fill={NIGHT} stroke="none" />
    </g>
  );
}

// The crowd: heads along the sand, every third one with its arms up.
const crowd = Array.from({ length: 41 }, (_, i) => ({
  x: i * 30 + ((i * 13) % 11) - 4,
  y: 474 + ((i * 7) % 5) * 5,
  r: 11 + (i % 3),
  up: i % 3 === 1,
}));

const flame = (i: number) => ({ animationDelay: `${i * -0.17}s` }) as CSSProperties;

export function KochiNight({ burning, oldYear }: { burning: boolean; oldYear: string }) {
  return (
    <svg viewBox="0 0 1200 520" preserveAspectRatio="xMidYMax slice" className="ny-scene absolute inset-x-0 bottom-0 h-[max(54svh,43.4vw)] w-full" data-burning={burning || undefined} aria-hidden="true">
      <defs>
        <linearGradient id="ny-sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7a3550" />
          <stop offset="0.45" stopColor="#2b2355" />
          <stop offset="1" stopColor="#17183f" />
        </linearGradient>
        <radialGradient id="ny-fire">
          <stop offset="0" stopColor="#ffd43b" stopOpacity="0.75" />
          <stop offset="0.4" stopColor="#f2a33a" stopOpacity="0.35" />
          <stop offset="1" stopColor="#e2452f" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect y={250} width={1200} height={170} fill="url(#ny-sea)" />
      <g stroke="#f2a33a" strokeWidth={3} strokeLinecap="round" opacity={0.5}>
        <path d="M428 268h44M520 284h70M392 302h52M812 272h60M870 300h74M560 322h48M180 276h66M250 312h54M1010 290h60M470 340h36M800 334h50" />
      </g>
      <g className="ny-nets">
        <Net x={372} y={352} s={0.95} />
        <Net x={96} y={366} s={1.15} />
      </g>
      <g className="ny-far-net">
        <Net x={1080} y={360} s={1.1} flip />
      </g>
      <path d="M0 402Q300 366 600 384T1200 378V520H0Z" fill="#4a2f3f" />
      <path d="M0 440Q320 410 640 422T1200 416V520H0Z" fill="#33223a" />

      <g className="ny-man">
      <g className="ny-glow">
        <ellipse cx={712} cy={300} rx={300} ry={260} fill="url(#ny-fire)" />
      </g>

      {/* Pappanji: straw-stuffed, bearded, in a red suit, arms wide on his frame */}
      <g className="ny-pappanji">
        <path d="M596 238H828M712 200V470M672 470 712 380 752 470" stroke="#3d2718" strokeWidth={10} strokeLinecap="round" fill="none" />
        <path d="M664 334 656 456H704L712 366 720 456H768L760 334Z" fill="#1f3f63" />
        <path d="M654 452h52v20h-60q0-16 8-20M770 452h-52v20h60q0-16-8-20" fill="#14141f" />
        <path d="M668 212H756L828 222V256L766 262 770 350Q712 368 654 350L658 262 596 256V222Z" fill="#e2452f" />
        <path d="M712 214V358" stroke="#b3311d" strokeWidth={4} />
        <path d="M596 220h-14v38h14M828 220h14v38h-14" fill="#fffaee" />
        <path d="M584 226l-18-8M582 238h-20M584 250l-17 8M840 226l18-8M842 238h20M840 250l17 8" stroke="#f2a33a" strokeWidth={5} strokeLinecap="round" />
        <rect x={655} y={326} width={114} height={13} fill="#1d1b18" />
        <rect x={703} y={322} width={18} height={21} rx={3} fill="#ffd43b" />
        <g transform="rotate(-6 712 290)">
          <rect x={650} y={268} width={124} height={44} rx={5} fill="#fffaee" />
          <text x={712} y={303} textAnchor="middle" fontSize={38} fontWeight={900} fill="#1d1b18" style={{ fontStretch: "62.5%" }}>{oldYear}</text>
        </g>
        <circle cx={712} cy={168} r={42} fill="#d99a68" />
        <path d="M670 170Q668 232 712 240 756 232 754 170 744 192 712 190 680 192 670 170Z" fill="#fffaee" />
        <path d="M690 187q11-10 22 0 11-10 22 0-11 12-22 4-11 8-22-4" fill="#efe3c8" />
        <circle cx={697} cy={162} r={5} fill="#1d1b18" />
        <circle cx={727} cy={162} r={5} fill="#1d1b18" />
        <path d="M688 154l15-5M736 154l-15-5" stroke="#fffaee" strokeWidth={5} strokeLinecap="round" />
        <path d="M656 138H768V148H656ZM676 138 682 88H742L748 138Z" fill="#1d1b18" />
        <path d="M677 128 679 116H745L747 128Z" fill="#ffd43b" />
      </g>

      <g className="ny-flames">
        {[
          [606, 262, 0.62], [820, 262, 0.62], [664, 474, 1.5], [760, 474, 1.5], [712, 480, 2], [672, 402, 0.8], [752, 404, 0.85], [712, 122, 0.75],
        ].map(([x, y, s], i) => (
          <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
            <g className="flame" style={flame(i)}>
              <path d="M0 0C-38 -4 -36 -46 -14 -66 -14 -50 -6 -46 -2 -54 4 -74 -4 -88 4 -106 10 -82 38 -58 34 -28 32 -8 18 0 0 0Z" fill="#e2452f" />
              <path d="M0 0C-24 -2 -24 -32 -8 -46 -6 -34 0 -36 4 -48 10 -34 24 -28 20 -12 18 -2 10 0 0 0Z" fill="#f2a33a" />
              <path d="M0 0C-13 -1 -12 -17 -2 -27 2 -18 13 -14 10 -6 8 0 5 0 0 0Z" fill="#ffd43b" />
            </g>
          </g>
        ))}
      </g>

      </g>

      <g fill={NIGHT} stroke={NIGHT} strokeLinecap="round">
        {crowd.map((p, i) => (
          <g key={i} className={p.up ? "bob" : undefined} style={flame(i * 3)}>
            <circle cx={p.x} cy={p.y} r={p.r} stroke="none" />
            <path d={`M${p.x - 17} 540V${p.y + 26}q0-12 17-12t17 12V540Z`} stroke="none" />
            {p.up && <path d={`M${p.x - 13} ${p.y + 24}l-10-42M${p.x + 13} ${p.y + 24}l11-44`} strokeWidth={7} fill="none" />}
          </g>
        ))}
      </g>
    </svg>
  );
}
