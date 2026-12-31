import { describe, expect, it } from "vitest";
import { formatRange, perPerson, total } from "@/lib/budget";
import type { BudgetItemT } from "@/lib/schema";

const jeep: BudgetItemT = { label: "Jeep", basis: "perVehicle", capacity: 6, min: 3100, max: 3500 };
const fuel: BudgetItemT = { label: "Fuel", basis: "perGroup", min: 3200, max: 3200 };
const stay: BudgetItemT = { label: "Stay", basis: "perPerson", min: 750, max: 1100 };

describe("budget maths", () => {
  it("splits a jeep between the people in it", () => {
    expect(perPerson(jeep, 4)).toEqual({ min: 775, max: 875 });
    expect(perPerson(jeep, 6)).toEqual({ min: 3100 / 6, max: 3500 / 6 });
  });
  it("needs a second jeep past its capacity", () => {
    expect(perPerson(jeep, 7)).toEqual({ min: (3100 * 2) / 7, max: (3500 * 2) / 7 });
  });
  it("splits a group cost and keeps per-person costs as they are", () => {
    expect(perPerson(fuel, 2)).toEqual({ min: 1600, max: 1600 });
    expect(perPerson(stay, 6)).toEqual({ min: 750, max: 1100 });
  });
  it("adds up and formats in Indian style", () => {
    expect(total([jeep, fuel, stay], 4)).toEqual({ min: 775 + 800 + 750, max: 875 + 800 + 1100 });
    expect(formatRange({ min: 4675, max: 6125 }, 100)).toBe("₹4,700–6,100");
    expect(formatRange({ min: 100, max: 100 })).toBe("₹100");
    expect(formatRange({ min: 20, max: 75 })).toBe("₹20–80");
  });
});

import { readPlan, writePlan, itemId } from "@/lib/budget";

describe("plan in the link", () => {
  const d = { group: 4 };
  it("round-trips people, stay and skipped lines", () => {
    const q = writePlan("?utm_source=ig", { group: 6, stay: "mid", skip: ["fuel", "tea-factory-entry"] }, d);
    expect(q).toBe("?utm_source=ig&people=6&stay=mid&skip=fuel%2Ctea-factory-entry");
    expect(readPlan(q, d)).toEqual({ group: 6, stay: "mid", skip: ["fuel", "tea-factory-entry"] });
  });
  it("ignores bad group sizes and keeps defaults out of the link", () => {
    expect(readPlan("?people=0", d).group).toBe(4);
    expect(readPlan("?people=2.5", d).group).toBe(4);
    expect(readPlan("?people=abc", d).group).toBe(4);
    expect(writePlan("", { group: 4, stay: "budget", skip: [] }, d)).toBe("");
  });
  it("has no upper limit on group size", () => expect(readPlan("?people=25", d).group).toBe(25));
  it("makes stable ids", () => expect(itemId("Strawberries, jam, extras")).toBe("strawberries-jam-extras"));
});
