"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Eases a number to its new value so a changed total reads as a change.
 * Jumps straight there when the reader prefers reduced motion.
 */
export function useCountUp(target: number, ms = 520) {
  const [shown, setShown] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    const start = from.current;
    if (start === target) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = reduce ? 1 : Math.min(1, (now - t0) / ms);
      const eased = 1 - Math.pow(2, -10 * p); // exponential ease-out
      const v = p >= 1 ? target : start + (target - start) * eased;
      from.current = v;
      setShown(v);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, ms]);
  return shown;
}
