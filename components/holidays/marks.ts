import type { Mark } from "@/lib/holidays";

/** One colour per kind of day, the same in the day strips, the calendar and the key. */
export const MARK: Record<Mark, { cell: string; label: string }> = {
  trip: { cell: "bg-sun", label: "Travel day" },
  leave: { cell: "bg-red-deep text-white", label: "Take leave" },
  extra: { cell: "bg-[#ffc2d0] text-[#7d1738]", label: "Extra leave for Onam" },
  bonus: { cell: "bg-[#bfe6c9]", label: "Bonus 3-day weekend" },
};
