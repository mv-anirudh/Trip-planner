const ONES = ["ZERO", "ONE", "TWO", "THREE", "FOUR", "FIVE", "SIX", "SEVEN", "EIGHT", "NINE", "TEN", "ELEVEN", "TWELVE", "THIRTEEN", "FOURTEEN", "FIFTEEN"];

/** 1 → "ONE", "12–13" → "TWELVE–THIRTEEN"; day stamps read like the reels. */
export function dayWord(day: number | string): string {
  const one = (n: number) => ONES[n] ?? String(n);
  if (typeof day === "number") return one(day);
  return day
    .split(/[–-]/)
    .map((p) => {
      const n = Number(p.trim());
      return Number.isInteger(n) ? one(n) : p.trim().toUpperCase();
    })
    .join("–");
}
