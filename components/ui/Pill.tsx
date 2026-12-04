import type { CSSProperties, ReactNode } from "react";
import { Icon, type IconName } from "./Icon";

/** The reels' badge: rounded pill, slight tilt, pops in. Tones follow the house style. */
const tones = {
  paper: "bg-paper text-ink",
  ink: "bg-ink text-sun",
  red: "bg-red-deep text-white",
  green: "bg-green text-white",
} as const;

export function Pill({
  children,
  icon,
  tone = "paper",
  tilt = 0,
  delay = 0,
  pop = true,
  className = "",
}: {
  children: ReactNode;
  icon?: IconName;
  tone?: keyof typeof tones;
  tilt?: number;
  delay?: number;
  pop?: boolean;
  className?: string;
}) {
  return (
    <span
      className={`${pop ? "pop" : ""} inline-flex min-h-9 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[0.9375rem] leading-tight font-bold shadow-[0_6px_14px_-6px_rgb(29_27_24/0.45)] ${tones[tone]} ${className}`}
      style={{ "--tilt": `${tilt}deg`, "--d": delay, transform: `rotate(${tilt}deg)` } as CSSProperties}
    >
      {icon && <Icon name={icon} size={17} className="shrink-0" />}
      <span className="min-w-0">{children}</span>
    </span>
  );
}
