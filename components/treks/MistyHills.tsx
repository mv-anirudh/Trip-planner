import type { CSSProperties } from "react";
import { SummitFlag } from "@/components/scenery/Summit";

/**
 * Western Ghats at dawn, after the Agasthyarkoodam poster: a pale sun, blue ridges stacked into the
 * distance and bands of mist drifting between them. `statue` puts the Agasthya Muni figure on the top
 * peak, otherwise a red summit flag. Purely decorative.
 */
export function MistyHills({ statue = false }: { statue?: boolean }) {
  return (
    <svg viewBox="0 0 1200 560" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 size-full" aria-hidden="true">
      <defs>
        <radialGradient id="mh-glow" cx="0.68" cy="0.3" r="0.5">
          <stop offset="0" stopColor="#fff3b8" stopOpacity="0.95" />
          <stop offset="0.35" stopColor="#ffe58a" stopOpacity="0.35" />
          <stop offset="1" stopColor="#ffe58a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="mh-mist" x1="0" x2="1">
          <stop offset="0" stopColor="#eef2f3" stopOpacity="0" />
          <stop offset="0.25" stopColor="#eef2f3" stopOpacity="0.85" />
          <stop offset="0.75" stopColor="#eef2f3" stopOpacity="0.85" />
          <stop offset="1" stopColor="#eef2f3" stopOpacity="0" />
        </linearGradient>
        <filter id="mh-soft" x="-20%" y="-200%" width="140%" height="500%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
      </defs>
      <rect width="1200" height="560" fill="url(#mh-glow)" />
      <g className="hero-sun" style={{ transformBox: "fill-box", transformOrigin: "center" }}>
        <circle cx="820" cy="170" r="62" fill="#fff6cf" />
      </g>
      {/* birds */}
      <g fill="none" stroke="#2c3a4a" strokeWidth="4" strokeLinecap="round" className="trek-birds">
        <path d="M690 96q10-7 20 0" />
        <path d="M722 110q9-6 18 0" />
        <path d="M748 92q8-6 16 0" />
      </g>

      {/* far ridges, palest first */}
      <path className="hero-ridge" style={{ "--d": 0 } as CSSProperties} d="M0 330 C120 290 200 300 300 270 S470 300 560 262 S720 210 800 236 S980 300 1060 270 1200 280 1200 280 V560 H0Z" fill="#b9a9b8" opacity="0.75" />
      <g className="mist mist-a" filter="url(#mh-soft)" opacity="0.75">
        <rect x="-200" y="300" width="900" height="46" rx="23" fill="url(#mh-mist)" />
        <rect x="600" y="318" width="800" height="38" rx="19" fill="url(#mh-mist)" />
      </g>
      <path className="hero-ridge" style={{ "--d": 1 } as CSSProperties} d="M0 380 C110 350 220 360 330 330 S520 352 620 318 L700 250 L760 300 C820 330 940 350 1040 336 S1200 350 1200 350 V560 H0Z" fill="#7f97a8" />
      {/* the top: the highest point sits at (700, 250) */}
      <g className="hero-ridge" style={{ "--d": 1 } as CSSProperties}>
        {statue ? (
          <g transform="translate(700 250)" fill="#3e4a52">
            {/* Agasthya Muni, seated sage with a raised hand: a small silhouette on the peak */}
            <ellipse cx="0" cy="-36" rx="7" ry="8" />
            <path d="M-4 -46 q4 -10 8 0z" />
            <path d="M-10 -28 h20 l4 26 h-28z" />
            <path d="M8 -26 l9 -14 3 2 -8 15z" />
            <rect x="-14" y="-3" width="28" height="5" rx="2" />
          </g>
        ) : (
          <SummitFlag transform="translate(700 252) scale(0.8)" still />
        )}
      </g>
      <g className="mist mist-b" filter="url(#mh-soft)" opacity="0.8">
        <rect x="-100" y="372" width="1000" height="54" rx="27" fill="url(#mh-mist)" />
        <rect x="700" y="390" width="700" height="40" rx="20" fill="url(#mh-mist)" />
      </g>
      <path className="hero-ridge" style={{ "--d": 2 } as CSSProperties} d="M0 440 C140 400 260 420 380 396 S600 430 720 404 S930 380 1040 410 1200 420 1200 420 V560 H0Z" fill="#4f7a74" />
      <g className="mist mist-a" filter="url(#mh-soft)" opacity="0.75">
        <rect x="200" y="440" width="1100" height="50" rx="25" fill="url(#mh-mist)" opacity="0.7" />
      </g>
      <path className="hero-ridge" style={{ "--d": 3 } as CSSProperties} d="M0 500 C160 470 300 486 440 470 S700 496 840 478 S1080 460 1200 482 V560 H0Z" fill="#2f5e4c" />
    </svg>
  );
}
