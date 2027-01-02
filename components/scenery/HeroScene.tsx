import type { ComponentType } from "react";
import type { Trip } from "@/lib/schema";
import Tea from "./scenes/tea";
import Snow from "./scenes/snow";
import Pine from "./scenes/pine";
import Valley from "./scenes/valley";
import Himal from "./scenes/himal";
import Dal from "./scenes/dal";
import Nilgiri from "./scenes/nilgiri";
import Andaman from "./scenes/andaman";
import Summit from "./scenes/summit";
import Desert from "./scenes/desert";
import Bhutan from "./scenes/bhutan";
import Meghalaya from "./scenes/meghalaya";
import Pahalgam from "./scenes/pahalgam";
import Lakshadweep from "./scenes/lakshadweep";
import Radhanagar from "./scenes/radhanagar";
import Valparai from "./scenes/valparai";
import Coorg from "./scenes/coorg";
import Tawang from "./scenes/tawang";
import Dhanushkodi from "./scenes/dhanushkodi";
import Gokarna from "./scenes/gokarna";
import Gavi from "./scenes/gavi";
import Home from "./scenes/home";

const SCENES: Record<Trip["scene"] | "home", ComponentType> = {
  tea: Tea,
  snow: Snow,
  pine: Pine,
  valley: Valley,
  himal: Himal,
  dal: Dal,
  nilgiri: Nilgiri,
  andaman: Andaman,
  summit: Summit,
  desert: Desert,
  bhutan: Bhutan,
  meghalaya: Meghalaya,
  pahalgam: Pahalgam,
  lakshadweep: Lakshadweep,
  radhanagar: Radhanagar,
  valparai: Valparai,
  coorg: Coorg,
  tawang: Tawang,
  dhanushkodi: Dhanushkodi,
  gokarna: Gokarna,
  gavi: Gavi,
  home: Home,
};

/**
 * A page's hero scenery, drawn on the server. Browser code must not import this file: it holds every scene.
 * Use LazyScene there, which fetches one scene at a time.
 */
export function HeroScene({ scene }: { scene: Trip["scene"] | "home" }) {
  const Scene = SCENES[scene];
  return <Scene />;
}
