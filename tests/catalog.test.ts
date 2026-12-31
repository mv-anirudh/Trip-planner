import { describe, expect, it } from "vitest";
import { summarise } from "@/lib/catalog";
import { allTrips } from "@/lib/trips";

const trips = allTrips().map(summarise);

describe("trip moods", () => {
  const tagged = (tag: string) => trips.filter((t) => (t.tags as string[]).includes(tag)).map((t) => t.slug).sort();

  it("knows the short trips and the ones abroad", () => {
    expect(tagged("short")).toEqual(["coorg-from-kannur", "dhanushkodi-by-train", "gokarna-beach-walk", "kashmir-winter", "kolukkumalai-vattavada", "ooty-weekend", "valparai-athirappilly"]);
    expect(tagged("abroad")).toEqual(["bhutan-by-train", "nepal-from-kerala", "thailand-from-kochi"]);
  });

  it("says how long and from where on one line", () => {
    expect(trips.find((t) => t.slug === "spiti-winter")?.when).toBe("12 days · from Kerala");
  });
});
