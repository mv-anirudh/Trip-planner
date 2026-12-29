import { cloudPath, ridgePath, rnd } from "../shapes";

/**
 * Coorg: Mandalpatti at sunrise. The Western Ghats rise out of a sea of clouds, the jeep track winds up the
 * grass hill to the viewpoint, and coffee grows along the road in front. Shared by the hero, card and link preview.
 */
export function coorgShapes(bottom = 900) {
  const puffs = (seed: number, y: number, n: number, s: number) =>
    Array.from({ length: n }, (_, i) => cloudPath(-150 + (i * 1500) / n + rnd(seed, i) * 50, y + rnd(seed + 3, i) * 16, s + rnd(seed + 5, i) * 0.4)).join(" ");
  return {
    far: ridgePath({ y: 338, amp: 58, seed: 811, bumps: 3, bottom }),
    mid: ridgePath({ y: 404, amp: 46, seed: 823, bumps: 5, bottom }),
    cloudsFar: puffs(31, 392, 12, 0.7),
    cloudsMid: puffs(37, 450, 12, 0.9),
    cloudsNear: puffs(41, 528, 11, 1),
    sea: (y: number) => `M-160,${y} H1360 V${bottom} H-160Z`,
    /** the viewpoint hill; the top is a broad shoulder at about (735, 280) */
    hill: `M350,${bottom} L372,520 C440,470 500,384 588,322 C640,288 690,277 742,280 C806,284 856,322 936,350 C1036,384 1150,398 1500,408 L1500,${bottom}Z`,
    /** the side of the hill the sun has not reached */
    hillShade: `M742,280 C806,284 856,322 936,350 C1036,384 1150,398 1500,408 L1500,${bottom} L900,${bottom} C860,560 900,470 842,408 C806,366 752,330 742,280Z`,
    /** bottom right to the viewpoint */
    track: "M1500,476 C1180,462 930,486 780,452 C660,424 700,388 800,378 C884,368 862,334 790,324 C728,316 716,300 730,283",
    verge: `M-160,${bottom} L-160,566 C200,554 420,570 640,562 S1040,556 1360,566 L1360,${bottom}Z`,
    road: `M-160,${bottom} L-160,578 C200,572 420,580 640,577 S1040,574 1360,580 L1360,${bottom}Z`,
    ruts: "M-160,590 C200,584 420,592 640,589 S1040,586 1360,592",
  };
}
