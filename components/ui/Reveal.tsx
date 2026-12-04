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
  kind: "stamp" | "route";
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
        if (entries.some((e) => e.isIntersecting)) {
          el.dataset.inview = "";
          io.disconnect();
        }
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return (
    <Tag ref={ref} data-reveal={kind} className={className} {...rest}>
      {children}
    </Tag>
  );
}
