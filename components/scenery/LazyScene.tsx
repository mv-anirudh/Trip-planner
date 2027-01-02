"use client";

import { lazy, Suspense, type ComponentType } from "react";
import type { Trip } from "@/lib/schema";

/** One download per scene, so adding a trip never makes the home page heavier. */
const LOAD: Record<Trip["scene"], () => Promise<{ default: ComponentType }>> = {
  tea: () => import("./scenes/tea"),
  snow: () => import("./scenes/snow"),
  pine: () => import("./scenes/pine"),
  valley: () => import("./scenes/valley"),
  himal: () => import("./scenes/himal"),
  dal: () => import("./scenes/dal"),
  nilgiri: () => import("./scenes/nilgiri"),
  andaman: () => import("./scenes/andaman"),
  summit: () => import("./scenes/summit"),
  desert: () => import("./scenes/desert"),
  bhutan: () => import("./scenes/bhutan"),
  meghalaya: () => import("./scenes/meghalaya"),
  pahalgam: () => import("./scenes/pahalgam"),
  lakshadweep: () => import("./scenes/lakshadweep"),
  radhanagar: () => import("./scenes/radhanagar"),
  valparai: () => import("./scenes/valparai"),
  coorg: () => import("./scenes/coorg"),
  tawang: () => import("./scenes/tawang"),
  dhanushkodi: () => import("./scenes/dhanushkodi"),
  gokarna: () => import("./scenes/gokarna"),
  gavi: () => import("./scenes/gavi"),
};

const SCENES: Record<string, ComponentType> = Object.fromEntries(
  // a scene that can't be fetched leaves just the sky, rather than taking the page down
  Object.entries(LOAD).map(([scene, load]) => [scene, lazy(() => load().catch(() => ({ default: () => null })))]),
);

/** Fetches a scene ahead of its turn. If that fails, showing the scene tries again. */
export const preloadScene = (scene: Trip["scene"]) => void LOAD[scene]().catch(() => {});

/** A scene fetched when it is first shown; until it arrives only the sky shows. */
export function LazyScene({ scene }: { scene: Trip["scene"] }) {
  const Scene = SCENES[scene];
  return (
    <Suspense fallback={null}>
      <Scene />
    </Suspense>
  );
}
