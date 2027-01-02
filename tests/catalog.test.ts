import { describe, expect, it } from "vitest";
import { summarise, thousands } from "@/lib/catalog";
import { allTrips } from "@/lib/trips";

const trips = allTrips().map(summarise);

describe("trip moods", () => {
  const tagged = (tag: string) => trips.filter((t) => (t.tags as string[]).includes(tag)).map((t) => t.slug).sort();

  it("knows the short trips and the ones abroad", () => {
    expect(tagged("short")).toEqual(["coorg-from-kannur", "dhanushkodi-by-train", "gavi-by-bus-or-car", "gokarna-beach-walk", "kashmir-winter", "kolukkumalai-vattavada", "ooty-weekend", "valparai-athirappilly"]);
    expect(tagged("abroad")).toEqual(["bhutan-by-train", "nepal-from-kerala", "thailand-from-kochi"]);
  });

  it("writes small prices in full", () => {
    expect(thousands(666)).toBe("₹700");
    expect(thousands(43880)).toBe("₹43.9k");
  });

  it("says how long and from where on one line", () => {
    expect(trips.find((t) => t.slug === "spiti-winter")?.when).toBe("12 days · from Kerala");
    expect(trips.find((t) => t.slug === "gavi-by-bus-or-car")?.when).toBe("1 day · from Pathanamthitta");
  });
});
