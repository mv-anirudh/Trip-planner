import type { CSSProperties, ReactNode } from "react";

/**
 * Layered flat scenery behind a hero. Each layer is its own SVG so it can
 * parallax on its own compositor layer. All layers share one viewBox and are
 * bottom-anchored, so they line up at any width.
 */
export const VB = "0 0 1200 600";

export function Layer({ depth, d = 0, children, className = "" }: { depth: number; d?: number; children: ReactNode; className?: string }) {
  return (
    <div className="parallax absolute inset-0" style={{ "--parallax": `${depth * 110}px` } as CSSProperties} aria-hidden="true">
      <svg viewBox={VB} preserveAspectRatio="xMidYMax slice" className={`hero-ridge absolute inset-0 h-full w-full ${className}`} style={{ "--d": d } as CSSProperties}>
        {children}
      </svg>
    </div>
  );
}

export function Sun({ cx, cy, r, core, halo }: { cx: number; cy: number; r: number; core: string; halo: string }) {
  return (
    <div className="parallax absolute inset-0" style={{ "--parallax": "70px" } as CSSProperties} aria-hidden="true">
      <svg viewBox={VB} preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full overflow-visible">
        <g className="hero-sun" style={{ transformBox: "fill-box", transformOrigin: "center" }}>
          <circle className="halo" cx={cx} cy={cy} r={r * 2.1} fill={halo} opacity={0.22} />
          <circle className="halo" cx={cx} cy={cy} r={r * 1.5} fill={halo} opacity={0.4} />
          <circle cx={cx} cy={cy} r={r} fill={core} />
        </g>
      </svg>
    </div>
  );
}
