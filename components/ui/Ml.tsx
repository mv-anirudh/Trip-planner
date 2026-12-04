import type { CSSProperties, ReactNode } from "react";

/** Malayalam text: sets lang so the right font, line height and screen-reader voice apply. */
export function Ml({ children, className = "", style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <span lang="ml" className={className} style={style}>
      {children}
    </span>
  );
}
