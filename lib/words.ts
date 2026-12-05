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

/** The stamp on a day card: "Day ONE", "Buffer day", or a night label as written ("Night 0"). */
export function dayStamp(day: number | string): string {
  if (/^night/i.test(String(day))) return String(day);
  return /\d/.test(String(day)) ? `Day ${dayWord(day)}` : `${day} day`;
}

/** The same label in plain digits, for screen readers. */
export function dayLabel(day: number | string): string {
  if (/^night/i.test(String(day))) return String(day);
  return /\d/.test(String(day)) ? `Day ${day}` : `${day} day`;
}
