"use client";

import { useEffect, useRef, type ElementType, type HTMLAttributes, type ReactNode } from "react";

/**
 * Marks itself with data-inview the first time it scrolls into view; CSS in
 * globals.css does the animating. Nothing is hidden unless JS runs.
 */
export function Reveal({
  as: Tag = "div",
  kind,
  className,
  children,
  threshold = 0.35,
  ...rest
}: HTMLAttributes<HTMLElement> & {
  as?: ElementType;
  kind: "stamp" | "route" | "loop" | "rise";
  className?: string;
  children: ReactNode;
  threshold?: number;
}) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      el.dataset.inview = "";
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((e) => e.isIntersecting);
        if (kind === "loop") {
          // decorative loops (drifting clouds, snow) stop while nobody can see them
          if (visible) delete el.dataset.offscreen;
          else el.dataset.offscreen = "";
          return;
        }
        if (visible) {
          el.dataset.inview = "";
          io.disconnect();
        }
      },
      { threshold: kind === "loop" ? 0 : threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold, kind]);
  return (
    <Tag ref={ref} data-reveal={kind} className={className} {...rest}>
      {children}
    </Tag>
  );
}
