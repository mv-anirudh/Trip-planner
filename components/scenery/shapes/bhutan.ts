import { forestRidge, snowRange } from "../shapes";

/**
 * Tiger's Nest (Paro Taktsang) in outline, the right end of its ledge at (0, 0) and the temples stretching left:
 * three white blocks with maroon bands, stepped gold roofs and the buttresses that hold the ledge to the cliff.
 * Shared by the hero, the trip list and the link preview.
 */
export function nestShapes() {
  return {
    ledge: "M-176,0 H12 V10 H-176Z M-166,10 L-182,58 L-146,10Z M-64,10 L-88,62 L-36,10Z",
    walls: "M-120,0 V-40 H-52 V0Z M-52,0 V-62 H-4 V0Z M-168,0 V-26 H-120 V0Z",
    bands: "M-120,-40 V-30 H-52 V-40Z M-52,-62 V-52 H-4 V-62Z M-168,-26 V-18 H-120 V-26Z",
    roofs: "M-130,-40 L-102,-60 H-70 L-42,-40Z M-112,-60 L-86,-78 L-60,-60Z M-62,-62 L-40,-84 H-16 L6,-62Z M-48,-84 L-28,-104 L-8,-84Z M-176,-26 L-144,-46 L-112,-26Z",
    roofShade: "M-86,-60 H-70 L-42,-40 H-86Z M-28,-84 H-16 L6,-62 H-28Z M-28,-104 L-8,-84 H-28Z M-144,-46 L-112,-26 H-144Z",
    finials: "M-86,-78 V-92 M-28,-104 V-120 M-144,-46 V-58",
    windows: "M-108,-24 h8 v11 h-8Z M-90,-24 h8 v11 h-8Z M-72,-24 h8 v11 h-8Z M-42,-42 h8 v13 h-8Z M-24,-42 h8 v13 h-8Z M-156,-12 h7 v9 h-7Z",
  };
}

/**
 * Paro at dawn: a far snow range, the sheer cliff Tiger's Nest stands on (with the shelf it sits on at y = 334),
 * the pilgrim trail up its left flank, a pine hill and the near ground. Shared by the hero and the link preview.
 */
export function bhutanShapes(bottom = 900) {
  return {
    far: snowRange({ y: 474, amp: 210, seed: 401, n: 5, cap: 0.45, bottom }),
    cliff: `M240,${bottom} L240,540 L310,500 L336,420 L336,334 L520,334 L516,250 L524,196 L566,150 L640,168 L700,226 L760,300 L840,400 L940,520 L1000,${bottom}Z`,
    cliffShade: `M640,168 L700,226 L760,300 L840,400 L940,520 L1000,${bottom} L760,${bottom} L740,430 L690,330 L650,240Z`,
    trail: "M268,540 L322,508 L286,476 L330,446 L304,418 L334,388 L350,340",
    hills: forestRidge({ y: 548, amp: 22, seed: 409, trees: 20, hMin: 56, hMax: 104, bottom }),
    near: `M-60,${bottom} L-60,574 C200,558 400,582 640,568 S1040,554 1260,572 L1260,${bottom}Z`,
  };
}
