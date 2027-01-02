import type { ReactNode } from "react";
import { Longtail, SunsetSun, WatArun } from "@/components/scenery/Andaman";
import { FlagLine, Pilgrims, TigersNest } from "@/components/scenery/Bhutan";
import { Camel, CampHut, Campfire, JaisalmerFort, Khejri } from "@/components/scenery/Desert";
import { CoffeeBranch, HillJeep, SunriseWatchers } from "@/components/scenery/Coorg";
import { BeachedBoat, ChurchRuin, EndPillar, RoadFriends, SeaTrain } from "@/components/scenery/Dhanushkodi";
import { CliffWalkers, FiveBeaches } from "@/components/scenery/Gokarna";
import { Canopy, DamTop, Elephant, FRONT_TONES, GaviBus, HILL_TONES, KakkiDam } from "@/components/scenery/Gavi";
import { Houseboat, Shikara } from "@/components/scenery/Dal";
import { DawkiBoat, FallMist, FallStreaks, Fern, RootBridge } from "@/components/scenery/Meghalaya";
import { Homestay } from "@/components/scenery/Homestay";
import { LagoonBoat, Palm, PassengerShip } from "@/components/scenery/Lakshadweep";
import { PedalSwan } from "@/components/scenery/Nilgiri";
import { Boulder, UnionTaxi } from "@/components/scenery/Pahalgam";
import { IslandShip, RainTree } from "@/components/scenery/Radhanagar";
import { cloudPath, rnd, teaRows } from "@/components/scenery/shapes";
import { coorgShapes } from "@/components/scenery/shapes/coorg";
import { dhanushkodiShapes } from "@/components/scenery/shapes/dhanushkodi";
import { gaviShapes } from "@/components/scenery/shapes/gavi";
import { gokarnaShapes } from "@/components/scenery/shapes/gokarna";
import { tawangShapes } from "@/components/scenery/shapes/tawang";
import { valparaiShapes } from "@/components/scenery/shapes/valparai";
import { HillCab, TawangMonastery } from "@/components/scenery/Tawang";
import { Stupa } from "@/components/scenery/Stupa";
import { Headlamps, SummitFlag, Tent } from "@/components/scenery/Summit";
import { RiderBike } from "@/components/scenery/Valparai";
import type { Trip } from "@/lib/schema";

// The sun comes up as the picture arrives; water shimmers and lamps glow. globals.css has the same moves for the hero scenes.
const MOTION = `@media (prefers-reduced-motion: no-preference) {
  .poster-sun { animation: up 2.2s cubic-bezier(0.16, 1, 0.3, 1) 0.2s both; }
  .glint { animation: glint 4.5s ease-in-out infinite; }
  .halo { animation: breathe 5s ease-in-out infinite alternate; transform-box: fill-box; transform-origin: center; }
}
@keyframes up { from { transform: translateY(80px); } }
@keyframes glint { 0%, 100% { opacity: 0.25; } 50% { opacity: 0.8; } }
@keyframes breathe { to { transform: scale(1.06); } }`;

/**
 * One drawing per place, composed for a tall card: 360 × 450, with the top third left to the sky
 * (that is where the name goes) and one landmark large enough to recognise at thumb size.
 * The sky itself is the card's own gradient. Served as /posters/<scene>.svg, so the page's CSS doesn't reach it.
 */
export function PosterArt({ scene }: { scene: Trip["scene"] }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 450" width="360" height="450">
      <style>{MOTION}</style>
      {ART[scene]}
    </svg>
  );
}

function Stars({ seed, n = 22 }: { seed: number; n?: number }) {
  return (
    <g fill="#fff">
      {Array.from({ length: n }, (_, i) => (
        <circle key={i} cx={Math.round(rnd(seed, i) * 360)} cy={Math.round(rnd(seed + 6, i) * 210)} r={i % 4 ? 1.1 : 1.8} opacity={0.35 + (i % 5) * 0.11} />
      ))}
    </g>
  );
}

function Orb({ cx, cy, r, core, halo }: { cx: number; cy: number; r: number; core: string; halo: string }) {
  return (
    <g className="poster-sun">
      <circle cx={cx} cy={cy} r={r * 1.9} fill={halo} opacity="0.2" />
      <circle cx={cx} cy={cy} r={r * 1.4} fill={halo} opacity="0.35" />
      <circle cx={cx} cy={cy} r={r} fill={core} />
    </g>
  );
}

/** A deodar: three skirts of branches, with snow on them if `snow` is set. */
function Deodar({ x, y, h, fill, snow }: { x: number; y: number; h: number; fill: string; snow?: boolean }) {
  const w = h * 0.3;
  const tier = (top: number, half: number, foot: number) => `M${x},${y - h * top} L${x + w * half},${y - h * foot} H${x - w * half}Z`;
  return (
    <g>
      <path d={`${tier(1, 0.6, 0.62)} ${tier(0.78, 0.82, 0.34)} ${tier(0.52, 1.05, 0.04)}`} fill={fill} />
      {snow && <path d={`M${x},${y - h} l${w * 0.26},${h * 0.17} h${-w * 0.52}Z`} fill="#eef5f6" />}
    </g>
  );
}

const FLAG = ["#2f6fd0", "#fffaee", "#e2452f", "#2f9e63", "#ffd43b"];

/** A sagging string of prayer flags from one point to another. */
function Flags({ from: [x0, y0], to: [x1, y1], sag = 16, n = 11 }: { from: [number, number]; to: [number, number]; sag?: number; n?: number }) {
  return (
    <g>
      <path d={`M${x0},${y0} Q${(x0 + x1) / 2},${(y0 + y1) / 2 + sag * 2} ${x1},${y1}`} stroke="#3b2216" strokeWidth="1.5" fill="none" />
      {Array.from({ length: n }, (_, i) => {
        const t = (i + 0.5) / n;
        const x = x0 + (x1 - x0) * t;
        const y = y0 + (y1 - y0) * t + 4 * sag * t * (1 - t);
        return <path key={i} d={`M${x - 6},${y} h12 l-6,14Z`} fill={FLAG[i % 5]} />;
      })}
    </g>
  );
}

/* Kolukkumalai: the sun coming up behind Meesapulimala, a sea of cloud, tea rows falling away. */
const tea: ReactNode = (
  <>
    <Orb cx={236} cy={238} r={54} core="#ffd43b" halo="#ff9f3f" />
    <path d="M-10,330 L58,262 L92,286 L136,236 L172,270 L214,330Z" fill="#a8645d" />
    <path d="M136,236 l17,18 l-11,-3 l-8,9 l-9,-10Z" fill="#f6d9c4" />
    <path d="M180,330 L292,282 L370,318 V330Z" fill="#c98879" />
    <g fill="#fffaee">
      {[-30, 45, 120, 200, 280, 345].map((x, i) => (
        <path key={x} d={cloudPath(x, 318 + (i % 3) * 8, 0.75 + (i % 2) * 0.2)} />
      ))}
      <rect x="-10" y="332" width="380" height="40" />
    </g>
    <path d="M-10,362 C60,326 130,344 190,366 S300,340 370,348 V460 H-10Z" fill="#2f6b55" />
    <path d="M-10,396 C90,360 210,372 370,408 V460 H-10Z" fill="#1e7a52" />
    {[0, 1, 2, 3].map((i) => (
      <path key={i} d={`M-10,${408 + i * 15} C90,${376 + i * 17} 220,${384 + i * 17} 370,${420 + i * 15}`} stroke="#124c33" strokeWidth="6" strokeLinecap="round" fill="none" />
    ))}
  </>
);

/* Spiti: Key Monastery stacked up its crag under the winter peaks, a moon and a line of prayer flags. */
const snow: ReactNode = (
  <>
    <Stars seed={7} />
    <Orb cx={292} cy={176} r={24} core="#f3f6ff" halo="#9db8e6" />
    <path d="M-10,318 L62,206 L122,284 L196,196 L270,296 L322,236 L370,292 V460 H-10Z" fill="#5b6f93" />
    <path d="M62,206 l24,36 l-14,-6 l-10,12 l-12,-14 l-12,8Z M196,196 l28,38 l-16,-7 l-11,13 l-13,-15 l-13,9Z M322,236 l19,23 l-12,-4 l-7,9 l-9,-10 l-8,5Z" fill="#eaf2ff" />
    <path d="M30,420 C70,372 112,296 172,276 C232,284 286,358 338,420Z" fill="#9a7458" />
    <path d="M172,276 C232,284 286,358 338,420 H206Z" fill="#7d5b45" />
    {[
      [152, 262, 44], [128, 290, 36], [172, 288, 52], [104, 318, 48], [158, 316, 38], [204, 318, 46],
      [82, 348, 40], [128, 346, 56], [192, 346, 34], [232, 350, 44], [102, 376, 44], [154, 376, 52], [214, 378, 38],
    ].map(([x, y, w]) => (
      <g key={`${x}-${y}`}>
        <rect x={x} y={y} width={w} height="26" fill="#fdf6e6" />
        <rect x={x - 2} y={y - 5} width={w + 4} height="7" fill="#9c3d2b" />
        {Array.from({ length: Math.floor(w / 13) }, (_, i) => (
          <rect key={i} x={x + 6 + i * 13} y={y + 9} width="5" height="9" fill="#3b2216" />
        ))}
      </g>
    ))}
    <rect x="160" y="240" width="28" height="22" fill="#9c3d2b" />
    <path d="M156,240 H192 L174,224Z" fill="#ffd43b" />
    <Flags from={[174, 226]} to={[352, 318]} sag={14} />
    <path d="M-10,404 C70,386 130,420 210,408 S320,392 370,404 V460 H-10Z" fill="#eef4fb" />
    <path d="M-10,430 C90,416 220,446 370,426 V460 H-10Z" fill="#d9e5f3" />
  </>
);

/* Jibhi: the waterfall coming down through the deodars, a wooden homestay beside the river. */
const pine: ReactNode = (
  <>
    <Stars seed={19} n={16} />
    <path d="M-10,290 L74,198 L146,272 L238,190 L370,296 V460 H-10Z" fill="#5f8790" />
    <path d="M74,198 l25,28 l-15,-5 l-10,11 l-12,-13 l-12,8Z M238,190 l30,28 l-17,-4 l-12,10 l-13,-13 l-12,7Z" fill="#eef5f6" />
    <path d="M-10,278 C50,250 96,266 130,262 L140,420 H-10Z M370,262 C300,244 250,270 216,264 L206,420 H370Z" fill="#2c5a50" />
    {[16, 52, 90, 120, 236, 268, 304, 342].map((x, i) => (
      <Deodar key={x} x={x} y={300 + (i % 3) * 10} h={58 + (i % 4) * 9} fill="#2c5a50" snow />
    ))}
    {/* the falls */}
    <path d="M142,262 C150,300 132,340 140,400 H212 C200,340 218,300 204,264Z" fill="#cfe9f2" />
    <path d="M160,272 C164,312 152,350 158,396 M186,276 C182,320 194,356 188,398" stroke="#fff" strokeWidth="5" strokeLinecap="round" fill="none" />
    <path d="M-10,330 C40,318 108,350 134,396 H-10Z M370,326 C300,318 240,352 214,396 H370Z" fill="#173d34" />
    {[26, 70, 112].map((x, i) => (
      <Deodar key={x} x={x} y={396 - (i % 2) * 8} h={92 - i * 10} fill="#173d34" snow />
    ))}
    <Deodar x={340} y={388} h={118} fill="#173d34" snow />
    <Homestay transform="translate(272 402) scale(0.45)" smoke={false} />
    <path d="M-10,398 C70,384 150,408 230,396 S330,388 370,398 V460 H-10Z" fill="#4f93ad" />
    <g fill="#fff" opacity="0.85">
      <ellipse cx="156" cy="399" rx="22" ry="7" />
      <ellipse cx="188" cy="401" rx="26" ry="8" />
    </g>
    <path d="M-10,430 C80,418 200,444 370,424 V460 H-10Z" fill="#f4f8fa" />
  </>
);

/* Manali, Kasol, Tosh: the Parvati valley, a suspension bridge over the green river, houses lit on the slope. */
const valley: ReactNode = (
  <>
    <Stars seed={79} n={18} />
    <Orb cx={286} cy={180} r={22} core="#ffe3cf" halo="#f2a0a6" />
    <path d="M20,330 L112,214 L150,252 L204,188 L300,330Z" fill="#86689a" />
    <path d="M112,214 l20,22 l-13,-4 l-8,9 l-10,-12 l-9,6Z M204,188 l26,38 l-15,-6 l-11,12 l-13,-15 l-12,8Z" fill="#f6eaf1" />
    <path d="M-10,224 C60,262 120,330 176,372 L-10,420Z" fill="#4c3564" />
    <path d="M370,214 C300,262 240,330 186,372 L370,420Z" fill="#4c3564" />
    {[14, 46, 80].map((x, i) => (
      <Deodar key={x} x={x} y={274 + i * 30} h={52} fill="#35234a" />
    ))}
    {[346, 312].map((x, i) => (
      <Deodar key={x} x={x} y={262 + i * 28} h={52} fill="#35234a" />
    ))}
    <Homestay transform="translate(282 342) scale(0.22)" smoke={false} />
    <Homestay transform="translate(236 366) scale(0.18)" smoke={false} />
    <path d="M168,370 H194 C214,396 262,420 280,460 H66 C100,422 156,398 168,370Z" fill="#5cc0bd" />
    <path d="M172,392 c10,12 28,16 36,28 M132,436 c18,6 30,2 44,10" stroke="#c3f0ea" strokeWidth="4" strokeLinecap="round" fill="none" />
    <path d="M-10,368 C36,372 76,396 96,414 L66,460 H-10Z M370,364 C324,372 286,396 262,414 L286,460 H370Z" fill="#2b1d3d" />
    {/* the bridge */}
    <path d="M44,348 V398 M316,344 V396" stroke="#3b2216" strokeWidth="8" strokeLinecap="round" />
    <path d="M44,352 Q180,420 316,348" stroke="#e0a82e" strokeWidth="3" fill="none" />
    <path d="M40,394 Q180,426 320,392" stroke="#8c4f2c" strokeWidth="9" fill="none" />
    {[80, 116, 152, 188, 224, 260, 292].map((x) => {
      const t = (x - 44) / 272;
      return <path key={x} d={`M${x},${352 - 4 * t + 134 * t * (1 - t)} V${396 - 2 * t + 62 * t * (1 - t)}`} stroke="#e0a82e" strokeWidth="1.6" />;
    })}
    <Flags from={[44, 348]} to={[316, 344]} sag={18} n={13} />
  </>
);

/* Nepal: Machhapuchhre's fishtail in the first light, a stupa and its flags beside Phewa Lake. */
const himal: ReactNode = (
  <>
    <Stars seed={109} n={14} />
    <Orb cx={62} cy={266} r={28} core="#fff0c9" halo="#ffb98a" />
    <path d="M-10,340 L56,282 L104,312 L150,296 L370,340Z" fill="#8f7fb4" />
    <path d="M64,356 L196,188 L216,214 L236,178 L370,356Z" fill="#6a5a98" />
    <path d="M196,188 L216,214 L236,178 L282,239 L262,232 L250,252 L232,226 L214,248 L196,230 L176,246 L158,236Z" fill="#fff4f0" />
    <path d="M236,178 L282,239 L262,232 L240,214Z" fill="#ffc9b8" />
    <path d="M-10,326 C60,306 110,344 180,336 S300,312 370,330 V460 H-10Z" fill="#2f5d58" />
    <path d="M-10,358 H370 V460 H-10Z" fill="#58a6bd" />
    <path d="M36,372 h54 M52,384 h30 M122,370 h40" stroke="#ffd9c2" strokeWidth="4" strokeLinecap="round" />
    <path d="M70,460 C110,410 190,398 262,402 S340,404 370,394 V460Z" fill="#2b3f3b" />
    <Stupa transform="translate(228 428) scale(1.12)" />
  </>
);

/* Kashmir: a houseboat with every window lit on Dal Lake, a shikara crossing in front, snow peaks behind. */
const dal: ReactNode = (
  <>
    <Stars seed={179} />
    <Orb cx={70} cy={184} r={22} core="#f3f6ff" halo="#b9cff0" />
    <path d="M-10,320 L66,226 L116,278 L206,184 L286,286 L322,248 L370,300 V340 H-10Z" fill="#4f6d9e" />
    <path d="M66,226 l22,23 l-13,-4 l-9,9 l-10,-11 l-11,7Z M206,184 l34,43 l-19,-8 l-14,14 l-16,-18 l-16,10Z M322,248 l18,20 l-11,-3 l-7,7 l-8,-9 l-7,4Z" fill="#eef4ff" />
    <path d="M-10,306 C60,284 130,316 200,306 S320,286 370,304 V340 H-10Z" fill="#23395c" />
    {[24, 48, 300, 322, 346].map((x, i) => (
      <Deodar key={x} x={x} y={322} h={36 + (i % 2) * 10} fill="#23395c" />
    ))}
    <path d="M-10,322 H370 V460 H-10Z" fill="#30598a" />
    <Houseboat transform="translate(166 352) scale(1.15)" smoke={false} />
    <path d="M30,382 h50 M270,374 h56 M96,444 h70 M250,438 h44" stroke="#9cc0e6" strokeWidth="4" strokeLinecap="round" opacity="0.75" />
    <Shikara transform="translate(204 418) scale(1.12)" still />
  </>
);

/* Ooty: the blue toy train crossing its stone viaduct through the tea, a pedal swan on the lake below. */
const nilgiri: ReactNode = (
  <>
    <Orb cx={284} cy={188} r={28} core="#fff6cf" halo="#fde9a0" />
    <path d="M-10,276 C50,222 110,262 168,236 S290,214 370,266 V460 H-10Z" fill="#8fbfae" />
    <path d="M-10,288 C60,258 130,306 200,278 S310,262 370,290 V460 H-10Z" fill="#4f9380" />
    {[22, 44, 70, 292, 318, 344].map((x, i) => (
      <Deodar key={x} x={x} y={302 + (i % 3) * 6} h={44} fill="#1d5a45" />
    ))}
    {/* viaduct */}
    <path d="M-10,320 H370 V384 H344 V362 a22,22 0 0 0 -44,0 V384 H276 V362 a22,22 0 0 0 -44,0 V384 H208 V362 a22,22 0 0 0 -44,0 V384 H140 V362 a22,22 0 0 0 -44,0 V384 H72 V362 a22,22 0 0 0 -44,0 V384 H-10Z" fill="#c9a46d" />
    <path d="M-10,320 H370" stroke="#5a3b22" strokeWidth="6" />
    {/* the train, climbing to the right */}
    {[34, 112, 190].map((x) => (
      <g key={x}>
        <rect x={x} y="282" width="72" height="32" rx="6" fill="#1f5fa8" />
        <rect x={x} y="282" width="72" height="8" rx="4" fill="#fff3d0" />
        {[8, 29, 50].map((dx) => (
          <rect key={dx} x={x + dx} y="294" width="14" height="11" rx="2" fill="#fff3d0" />
        ))}
        <circle cx={x + 16} cy="316" r="5" fill="#1d1b18" />
        <circle cx={x + 56} cy="316" r="5" fill="#1d1b18" />
      </g>
    ))}
    <path d="M270,314 V290 H296 V278 H312 V290 H318 Q328,292 328,314Z" fill="#17365c" />
    <rect x="274" y="294" width="14" height="10" rx="2" fill="#ffd43b" />
    <circle cx="284" cy="316" r="5" fill="#1d1b18" />
    <circle cx="314" cy="316" r="5" fill="#1d1b18" />
    <g fill="#f4faf3" opacity="0.9">
      <circle cx="304" cy="266" r="8" />
      <circle cx="290" cy="254" r="11" />
      <circle cx="270" cy="244" r="14" />
    </g>
    <path d="M-10,380 C80,368 190,392 370,376 V460 H-10Z" fill="#2f9e8c" />
    <path d="M40,398 h46 M232,394 h58 M270,414 h36" stroke="#c7efe2" strokeWidth="4" strokeLinecap="round" opacity="0.75" />
    <PedalSwan transform="translate(134 418) scale(1.5)" still />
    <path d="M-10,440 C90,420 220,452 370,424 V460 H-10Z" fill="#17603f" />
  </>
);

/* Thailand: Wat Arun and the limestone karsts against the sunset, a longtail coming across the water. */
const andaman: ReactNode = (
  <>
    <Stars seed={229} n={12} />
    <g className="poster-sun">
      <SunsetSun cx={214} cy={290} r={74} animate={false} />
    </g>
    <path d="M250,332 C262,310 266,276 282,270 C296,266 300,292 308,332Z M290,332 C308,300 312,224 332,206 C348,214 352,270 362,292 L370,300 V332Z" fill="#7d3566" />
    <path d="M-10,322 C40,312 130,330 200,332 H-10Z" fill="#35164a" />
    <WatArun transform="translate(92 328) scale(0.55)" animate={false} />
    <path d="M-10,330 H370 V460 H-10Z" fill="#1f8a92" />
    <path d="M168,344 H262 M184,358 H246 M198,374 H232" stroke="#ffdc85" strokeWidth="5" strokeLinecap="round" />
    <path d="M-10,424 C60,410 130,438 220,426 S320,412 370,420 V460 H-10Z" fill="#146a78" />
    <Longtail transform="translate(196 408) scale(1.05)" still />
  </>
);

/* Kedarkantha: headlamps zigzagging up to the summit flag before dawn, two tents lit at camp. */
const summit: ReactNode = (
  <>
    <Stars seed={269} />
    <Orb cx={294} cy={176} r={20} core="#fff6d8" halo="#9fb2ee" />
    <path d="M-10,318 L48,252 L96,300 L150,268 L262,272 L310,238 L370,296 V460 H-10Z" fill="#4a5c9e" />
    <path d="M48,252 l18,21 l-11,-4 l-7,8 l-8,-10 l-8,5Z M310,238 l20,20 l-12,-3 l-8,8 l-8,-10 l-8,5Z" fill="#dbe4fb" />
    <path d="M10,420 L100,318 L124,302 L180,190 L246,288 L268,304 L356,420Z" fill="#eef3fc" />
    <path d="M180,190 L246,288 L268,304 L356,420 H262 L214,320 L228,304Z" fill="#c3d0ec" />
    <Headlamps d="M130,414 L228,372 L144,338 L216,298 L160,268 L196,236 L180,196" gap={26} size={5.5} animate={false} />
    <SummitFlag transform="translate(180 191) scale(0.8)" still />
    {[16, 44, 74, 292, 320, 348].map((x, i) => (
      <Deodar key={x} x={x} y={404 + (i % 3) * 6} h={66 + (i % 2) * 20} fill="#1b2a5c" snow />
    ))}
    <path d="M-10,402 C80,388 190,420 370,396 V460 H-10Z" fill="#dfe8f8" />
    <Tent transform="translate(128 426) scale(0.8)" still />
    <Tent transform="translate(238 432) scale(0.62)" body="#e2452f" shade="#8f2418" still />
  </>
);

/* Rajasthan: Jaisalmer Fort against the setting sun, a camel caravan on the dune crest, a camp with its fire. */
const desert: ReactNode = (
  <>
    <Stars seed={331} n={14} />
    <g className="poster-sun">
      <SunsetSun cx={180} cy={252} r={62} animate={false} />
    </g>
    <path d="M-10,332 C60,314 120,328 200,320 S320,308 370,324 V460 H-10Z" fill="#e0705c" />
    <JaisalmerFort transform="translate(180 372) scale(0.5)" animate={false} />
    <path d="M-10,360 C80,344 160,364 250,352 S340,346 370,358 V460 H-10Z" fill="#b8503a" />
    <path d="M-10,398 C90,386 200,402 370,388 V460 H-10Z" fill="#8a3345" />
    <Camel transform="translate(108 398) scale(0.34)" still />
    <Camel transform="translate(158 400) scale(0.32)" turban="#ffd43b" still />
    <Camel transform="translate(204 401) scale(0.3)" still />
    <path d="M-10,430 C100,416 220,438 370,422 V460 H-10Z" fill="#4a1d3a" />
    <CampHut transform="translate(78 446) scale(0.5)" />
    <Campfire transform="translate(190 444) scale(0.5)" still />
    <Khejri transform="translate(300 440) scale(0.5)" />
  </>
);

/* Bhutan: the sun behind Tiger's Nest on its cliff, pilgrims on the trail, a rope of prayer flags, pines and mist. */
const bhutan: ReactNode = (
  <>
    <Orb cx={96} cy={222} r={26} core="#fff0c2" halo="#ffc982" />
    <path d="M-10,322 L40,262 L92,312 L150,258 L214,310 L282,250 L330,300 L370,268 V460 H-10Z" fill="#7b83bb" />
    <path d="M40,262 l16,19 l-10,-3 l-6,7 l-8,-9 l-8,4Z M150,258 l16,19 l-10,-3 l-6,7 l-8,-9 l-8,4Z M282,250 l16,19 l-10,-3 l-6,7 l-8,-9 l-8,4Z" fill="#fbe3d6" />
    <path d="M118,460 L118,404 L140,372 L146,330 L204,330 L202,276 L208,238 L224,222 L252,230 L276,262 L304,310 L338,360 L370,408 V460Z" fill="#54486e" />
    <path d="M252,230 L276,262 L304,310 L338,360 L370,408 V460 H262 L252,372 L238,318 L240,262Z" fill="#3c3355" />
    <TigersNest transform="translate(204 330) scale(0.5)" still />
    <Pilgrims d="M130,408 L146,392 L134,378 L152,366 L146,352 L158,342" gap={17} size={4.2} animate={false} />
    <FlagLine from={[236, 226]} to={[322, 366]} sag={12} n={8} still />
    <path d="M-10,404 C60,390 130,410 200,402 S320,392 370,404 V460 H-10Z" opacity="0.5" fill="#fff" />
    {[14, 44, 74, 300, 330, 352].map((x, i) => (
      <Deodar key={x} x={x} y={420 + (i % 3) * 6} h={58 + (i % 2) * 18} fill="#245f5a" />
    ))}
    <path d="M-10,424 C90,410 200,436 370,418 V460 H-10Z" fill="#123c40" />
  </>
);

/* Meghalaya: a waterfall down the gorge wall behind a double-decker root bridge, with trekkers on it, ferns and a boat on clear water. */
const meghalaya: ReactNode = (
  <>
    <Orb cx={280} cy={120} r={22} core="#fff6d6" halo="#d6f1d0" />
    <path d="M-10,336 C60,296 110,316 170,302 S300,288 370,312 V470 H-10Z" fill="#7fb8a6" />
    <path d={cloudPath(70, 330, 0.6)} fill="#fff" opacity="0.6" />
    <path d={cloudPath(300, 346, 0.55)} fill="#fff" opacity="0.5" />
    <path d="M70,470 V256 L96,236 L130,228 L168,208 L214,200 L256,210 L300,224 L346,246 V470Z" fill="#1f5a50" />
    <path d="M214,200 L256,210 L300,224 L346,246 V470 H236 L240,330Z" fill="#17463f" />
    {[100, 134, 170, 214, 258, 298, 332].map((x, i) => (
      <circle key={x} cx={x} cy={232 - Math.sin(i * 0.7) * 20} r={13 + (i % 3) * 3} fill={i % 3 ? "#2f8a5f" : "#3aa56a"} />
    ))}
    <path d="M198,202 H222 L230,404 H190Z" fill="#f4fbfb" opacity="0.94" />
    <path d="M205,206 L203,400 M212,206 L214,400" stroke="#c9edf0" strokeWidth="3" strokeLinecap="round" fill="none" />
    <ellipse cx="210" cy="402" rx="44" ry="9" fill="#fff" opacity="0.6" />
    <path d="M-10,470 V366 C20,356 60,352 98,358 L132,470Z" fill="#143d33" />
    <path d="M370,470 V368 C330,356 296,356 270,362 L246,470Z" fill="#143d33" />
    <path d="M62,368 C66,338 70,318 72,292 L94,292 L98,362Z" fill="#5a4636" />
    <path d="M268,364 L274,296 L296,296 L302,368Z" fill="#5a4636" />
    {([[58, 266, 34], [92, 250, 30], [28, 294, 26], [292, 262, 34], [262, 252, 28], [328, 288, 28]] as const).map(([x, y, r], i) => (
      <circle key={i} cx={x} cy={y} r={r} fill={i % 2 ? "#2a8a52" : "#1f7a4a"} />
    ))}
    <RootBridge transform="translate(98 356) scale(0.58)" animate={false} />
    <path d="M-10,470 V414 C80,406 160,420 250,412 S340,406 370,414 V470Z" fill="#3dbfb4" />
    <path d="M-10,470 V448 C100,440 240,452 370,444 V470Z" fill="#2a9a95" />
    <DawkiBoat transform="translate(196 434) scale(0.5)" animate={false} />
    <Fern x={24} y={478} h={76} animate={false} />
    <Fern x={338} y={478} h={70} animate={false} flip />
  </>
);

/* Pahalgam: snow falling on the Betaab peaks, the Lidder between white banks and a union taxi on the road. */
const pahalgam: ReactNode = (
  <>
    <Orb cx={292} cy={178} r={20} core="#fffbe8" halo="#cfe0ff" />
    <path d="M-10,322 L70,214 L122,276 L212,178 L292,280 L326,240 L370,292 V460 H-10Z" fill="#6d86b5" />
    <path d="M70,214 l28,34 l-15,-6 l-11,11 l-12,-13 l-12,8Z M212,178 l38,49 l-21,-9 l-15,16 l-17,-20 l-18,12Z M326,240 l24,29 l-14,-4 l-8,8 l-9,-10 l-9,6Z" fill="#f4f8ff" />
    <path d="M-10,340 C60,316 130,350 200,334 S320,318 370,336 V460 H-10Z" fill="#2c4a68" />
    <path d="M-10,358 C80,346 200,366 370,352 V460 H-10Z" fill="#eef4fc" />
    {[18, 48, 80, 292, 324, 352].map((x, i) => (
      <Deodar key={x} x={x} y={372 + (i % 3) * 5} h={68 + (i % 2) * 22} fill="#17324a" snow />
    ))}
    <path d="M-10,384 C90,374 250,392 370,380" stroke="#8496b8" strokeWidth="9" fill="none" />
    <UnionTaxi transform="translate(146 384) scale(0.8)" />
    <path d="M196,394 C222,404 160,414 138,428 C114,444 130,448 90,460 H264 C224,444 182,440 208,426 C240,412 232,402 212,394Z" fill="#3f8fb8" />
    <Boulder x={140} y={452} s={0.8} />
    <Boulder x={226} y={440} s={0.55} />
    <g fill="#fff">
      {Array.from({ length: 60 }, (_, i) => (
        <circle key={i} cx={Math.round(rnd(641, i) * 360)} cy={Math.round(rnd(643, i) * 450)} r={(1 + rnd(647, i) * 2).toFixed(1)} opacity="0.8" />
      ))}
    </g>
  </>
);

/* Lakshadweep: the sun rising behind the passenger ship, palms on a sand islet, a tour boat on the lagoon. */
const lakshadweep: ReactNode = (
  <>
    <Orb cx={150} cy={262} r={34} core="#fff3c4" halo="#ffd9a0" />
    <path d="M-10,290 H370 V460 H-10Z" fill="#1f95ad" />
    <path d="M110,274 h40 M96,284 h68" stroke="#ffe1a8" strokeWidth="4" strokeLinecap="round" />
    <PassengerShip transform="translate(86 292) scale(0.3)" still />
    <path d="M-10,332 C40,320 110,344 190,330 S320,320 370,332 V460 H-10Z" fill="#46cfc4" />
    <path d="M-10,334 C40,322 110,346 190,332 S320,322 370,334" stroke="#fff" strokeWidth="3.5" fill="none" opacity="0.85" />
    <path d="M80,376 C110,356 170,350 230,356 C270,362 300,372 316,382 C270,394 130,396 80,376Z" fill="#a6f0de" />
    <path d="M92,376 C120,360 170,356 226,360 C262,366 286,374 298,380 C250,390 130,390 92,376Z" fill="#f6e6bf" />
    <Palm transform="translate(176 372)" h={104} lean={-1} still />
    <Palm transform="translate(226 372)" h={86} still />
    <Palm transform="translate(272 376)" h={106} lean={-1} still />
    <LagoonBoat transform="translate(110 420) scale(0.6)" still />
    <path d="M-10,430 C60,416 140,440 220,428 S320,420 370,426 V460 H-10Z" fill="#128aa3" />
  </>
);

/* Andaman: the ship from Chennai in a turquoise bay, the flight home above, white sand and rainforest trees. */
const radhanagar: ReactNode = (
  <>
    <path d={`${cloudPath(70, 196, 0.6)} ${cloudPath(270, 236, 0.5)}`} fill="#fff" opacity="0.7" />
    <g transform="translate(214 158) rotate(-8) scale(0.7)" fill="#fffaee">
      <path d="M2,0 Q0,-5 -10,-5 H-16 L-30,-22 H-36 L-29,-5 H-44 L-50,-13 H-54 L-51,0 L-54,6 H-49 L-43,3 H-28 L-36,17 H-30 L-15,3 H-8 Q0,3 2,0Z" />
      <path d="M-34,2 H-190" stroke="#fffaee" strokeWidth="3" strokeLinecap="round" strokeDasharray="0.1 12" opacity="0.75" />
    </g>
    <path d="M-10,290 H370 V460 H-10Z" fill="#1679ad" />
    <path d="M206,300 a16,16 0 0 1 22,-18 a18,18 0 0 1 30,-14 a20,20 0 0 1 34,-10 a22,22 0 0 1 38,-6 a24,24 0 0 1 40,6 V304Z" fill="#1e7a52" />
    <path d="M198,304 C240,296 320,298 370,300 V310 C300,314 230,314 198,304Z" fill="#fbeecb" />
    <path d="M-10,334 C60,322 130,346 210,332 S320,324 370,332 V460 H-10Z" fill="#2fbcc4" />
    <IslandShip transform="translate(118 342) scale(0.5)" still />
    <path d="M-10,372 C70,362 150,392 230,378 S330,364 370,370 V460 H-10Z" fill="#93e6da" />
    <path d="M-10,392 C70,382 150,412 230,398 S330,384 370,390 V460 H-10Z" fill="#fbeecb" />
    <path d="M-10,390 C70,380 150,410 230,396 S330,382 370,388" stroke="#fff" strokeWidth="5" fill="none" />
    <RainTree transform="translate(268 424) scale(0.8)" h={170} still />
    <RainTree transform="translate(334 416) scale(0.8)" h={210} still />
    <path d="M-10,424 C70,414 170,436 260,424 S340,416 370,420 V460 H-10Z" fill="#f1dba6" />
  </>
);

/* Valparai: Athirappilly Falls, the hairpins through the tea above it and two friends on a bike. */
const vp = valparaiShapes(620);
const valparai: ReactNode = (
  <>
    <Orb cx={70} cy={176} r={24} core="#fff6cf" halo="#fde9a0" />
    <path d="M-10,262 C60,214 120,250 190,222 S310,206 370,240 V460 H-10Z" fill="#7fb7ad" />
    <g transform="translate(-262 68) scale(0.68)">
      <path d={vp.hill} fill="#2f7c5e" />
      {vp.terraces.map((d) => <path key={d} d={d} fill="none" stroke="#4bab7c" strokeWidth="15" strokeLinecap="round" opacity="0.5" />)}
      <path d={vp.road} fill="none" stroke="#e9d9ae" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      <path d={vp.cliff} fill="#2b4f47" />
      <path d={vp.cliffShade} fill="#1f3d38" />
      {vp.trees.map((t, i) => <circle key={i} cx={t.x} cy={t.y} r={t.r} fill={i % 3 ? "#1d6b45" : "#2a8a52"} />)}
      {vp.falls.map((d) => <path key={d} d={d} fill="#f4fbfb" />)}
      <FallStreaks lines={vp.fallLines} animate={false} />
      <path d={vp.pool} fill="#3fa9a6" />
      <FallMist cx={620} cy={530} animate={false} />
    </g>
    <path d="M-10,440 V424 H370 V460 H-10Z" fill="#3c4a50" />
    <path d="M-10,424 H370" stroke="#1a6b45" strokeWidth="8" />
    <RiderBike transform="translate(128 440) scale(0.95)" still />
    {teaRows({ y: 450, rows: 1, seed: 19, x0: -20, x1: 380 }).map((r) => <path key={r.d} d={r.d} fill="#124c33" />)}
  </>
);

/* Coorg: sunrise over Mandalpatti's sea of clouds, the jeep below and coffee in front. */
const cg = coorgShapes(700);
const coorg: ReactNode = (
  <>
    <Orb cx={104} cy={214} r={40} core="#fff3b0" halo="#ffe27a" />
    <g transform="translate(-250 22) scale(0.62)">
      <path d={cg.far} fill="#b9614c" />
      <path d={`${cg.cloudsFar} ${cg.sea(408)}`} fill="#ffdcb8" />
      <path d={cg.mid} fill="#8d4a45" />
      <path d={`${cg.cloudsMid} ${cg.sea(468)}`} fill="#ffead2" />
      <path d={cg.hill} fill="#6f8f3f" />
      <path d={cg.hillShade} fill="#4d7a3e" />
      <path d={cg.track} fill="none" stroke="#a8683f" strokeWidth="9" strokeLinecap="round" />
      <SunriseWatchers transform="translate(700 283) scale(1.5)" />
      <path d={`${cg.cloudsNear} ${cg.sea(546)}`} fill="#fff6e8" />
    </g>
    <path d="M-10,376 C80,368 240,382 370,374 V460 H-10Z" fill="#2f6b45" />
    <path d="M-10,386 C80,380 240,392 370,385 V460 H-10Z" fill="#a8683f" />
    <HillJeep transform="translate(176 404) scale(0.98)" still />
    {teaRows({ y: 424, rows: 1, seed: 27, x0: -20, x1: 380 }).map((r) => <path key={r.d} d={r.d} fill="#143d2b" />)}
    {[14, 128, 244, 350].map((x, i) => <CoffeeBranch key={x} seed={i + 1} joints={i % 2 ? 1 : 2} still transform={`translate(${x} 468) rotate(${i * 6 - 9}) scale(0.72)`} />)}
  </>
);

/* Tawang: the monastery lit on its snow ridge, prayer flags and the cab from Sela. */
const tw = tawangShapes(700);
const tawang: ReactNode = (
  <>
    <Orb cx={286} cy={92} r={17} core="#fff6d6" halo="#ffd9b0" />
    <g transform="translate(-196 6) scale(0.62)">
      <path d={tw.far.d} fill="#6a6394" />
      {tw.far.caps.map((c) => <path key={c} d={c} fill="#ffe4d6" />)}
      <path d={tw.mid.d} fill="#4b4a7c" />
      {tw.mid.caps.map((c) => <path key={c} d={c} fill="#dcd9f0" />)}
      <path d={tw.ridge} fill="#e6e9f8" />
      <path d={tw.ridgeShade} fill="#c3c8e6" />
      <path d={tw.path} fill="none" stroke="#a9a6cc" strokeWidth="7" strokeLinecap="round" />
      <TawangMonastery transform="translate(602 384)" still />
      <path d={tw.field} fill="#f3f5fd" />
      <path d={tw.road} fill="#7f83ab" />
      <path d={tw.bank} fill="#fbfcff" />
    </g>
    <path d="M22,404 V286 M340,404 V282" stroke="#2a1d2e" strokeWidth="4" strokeLinecap="round" />
    <FlagLine from={[22, 288]} to={[340, 284]} sag={16} n={14} still />
    <HillCab transform="translate(168 366) scale(0.8)" />
  </>
);

/* Dhanushkodi: the road between two seas, the pillar where it stops, the ruined church and the train on the Pamban bridge. */
const dk = dhanushkodiShapes(700);
const dhanushkodi: ReactNode = (
  <>
    <Orb cx={284} cy={176} r={20} core="#fff8de" halo="#fff0bd" />
    <path d={cloudPath(86, 214, 0.45)} fill="#fff6e2" opacity="0.75" />
    <g transform="translate(-318 -32) scale(0.83)">
      <path d={dk.sea} fill="#11708f" />
      <SeaTrain transform="translate(724 367)" />
      <path d={dk.piers} fill="#d9c7a4" />
      <path d={dk.deck} fill="#f3e6c8" />
      <path d={dk.girder} fill="none" stroke="#5c7480" strokeWidth="3" strokeLinejoin="round" />
      <path d={dk.towers} fill="#5c7480" />
      <path d={dk.seaNear} fill="#168fa6" />
      <path d={dk.ripples} stroke="#d2f3ee" strokeWidth="3.5" strokeLinecap="round" fill="none" opacity="0.55" className="glint" />
      <path d={dk.shallows} fill="#5cc9c4" />
      <path d={dk.foam} fill="#fff" />
      <path d={dk.sand} fill="#f4dca8" />
      <path d={dk.circle} fill="#4c5563" />
      <path d={dk.road} fill="#4c5563" />
      <path d={dk.dashes} fill="#ffd43b" />
      <EndPillar transform="translate(600 453)" />
      <BeachedBoat transform="translate(484 536) scale(0.82)" />
      <ChurchRuin transform="translate(712 538)" />
      <RoadFriends transform="translate(600 520)" />
    </g>
  </>
);

/* Gokarna: the five coves from the cliff above Paradise Beach, two walkers on the path and the sun just up. */
const gk = gokarnaShapes(720);
const gokarna: ReactNode = (
  <>
    <Orb cx={262} cy={176} r={20} core="#fff3c9" halo="#ffe2a0" />
    <path d={cloudPath(92, 196, 0.45)} fill="#ffe9d2" opacity="0.65" />
    <g transform="translate(-486 -180) scale(0.94)">
      <path d={gk.sea} fill="#1b7196" />
      <path d={gk.seaNear} fill="#1f86a6" />
      <path d={gk.ripples} stroke="#d6f1ee" strokeWidth="3.5" strokeLinecap="round" fill="none" opacity="0.55" className="glint" />
      <FiveBeaches k={gk} />
      <Palm transform="translate(812 660)" h={140} lean={-1} still />
      <path d={gk.front} fill="#2f7d4c" />
      <path d={gk.frontRed} fill="#a94a31" />
      <path d={gk.path} fill="#cf7650" />
      <CliffWalkers transform="translate(656 672)" />
    </g>
  </>
);

/* Gavi: the KSRTC bus on the Kakki dam, forest on both sides and an elephant at the stream below. */
const gv = gaviShapes(900);
const gavi: ReactNode = (
  <>
    <Orb cx={250} cy={176} r={20} core="#fff6cf" halo="#ffe6a6" />
    <g transform="translate(-239 -106) scale(0.69)">
      <path d={gv.far} fill="#6fa08a" />
      <path d={gv.mid} fill="#3f7f67" />
      <path d={gv.water} fill="#63b4bf" />
      <path d={gv.ripples} stroke="#fff0c9" strokeWidth="3.5" strokeLinecap="round" fill="none" className="glint" />
      <KakkiDam k={gv} />
      <GaviBus transform="translate(604 473) scale(1.15)" still />
      <DamTop k={gv} />
      <path d={gv.left} fill="#1b5f42" />
      <path d={gv.right} fill="#1b5f42" />
      <Canopy t={gv.leftTrees} tones={HILL_TONES} />
      <Canopy t={gv.rightTrees} tones={HILL_TONES} />
      <path d={gv.grass} fill="#6fa550" />
      <path d={gv.grassLight} fill="#86b85a" />
      <path d={gv.stream} fill="#63b4bf" />
      <Elephant transform="translate(746 752) scale(0.95)" tusks />
      <path d={gv.frontFill} fill="#0f4532" />
      <Canopy t={gv.front} tones={FRONT_TONES} />
    </g>
  </>
);

/** Every scene that has a poster. */
export const POSTERS = () => Object.keys(ART) as Trip["scene"][];

const ART: Record<Trip["scene"], ReactNode> = { tea, snow, pine, valley, himal, dal, nilgiri, andaman, summit, desert, bhutan, meghalaya, pahalgam, lakshadweep, radhanagar, valparai, coorg, tawang, dhanushkodi, gokarna, gavi };
