/**
 * Lakshadweep at sunrise: the open sea out to the horizon, a paler lagoon wrapping a sand islet, the reef line
 * where the swell breaks, and dark coral heads under the clear water. Shared by the hero, the trip list and the
 * link preview.
 */
export function lakshadweepShapes(bottom = 900) {
  return {
    sea: `M-60,${bottom} L-60,404 H1260 V${bottom}Z`,
    lagoon: `M-60,${bottom} L-60,478 C160,458 360,492 600,470 S1020,456 1260,476 L1260,${bottom}Z`,
    reef: "M-60,476 C160,456 360,490 600,468 S1020,454 1260,474",
    islet: "M420,516 C470,490 560,482 640,484 C720,486 790,496 830,516 C760,528 480,530 420,516Z",
    shallows: "M380,520 C440,496 560,488 640,490 C740,492 840,504 880,522 C800,540 460,542 380,520Z",
    coral: "M150,560 c14,-16 34,-12 44,2 c16,-8 30,2 26,14 h-72Z M980,552 c14,-14 32,-10 40,4 c14,-6 26,4 22,14 h-64Z M300,590 c12,-12 28,-8 36,4 c12,-6 24,2 20,12 h-58Z",
    glint: "M490 418 h24 M472 432 h60 M456 448 h92 M500 464 h14",
    ripples: "M110 506 h70 M960 500 h110 M220 560 h90 M860 574 h80 M40 596 h70",
    swell: `M-60,${bottom} L-60,586 C110,568 250,604 430,588 S760,566 940,592 S1160,582 1260,574 L1260,${bottom}Z`,
  };
}
