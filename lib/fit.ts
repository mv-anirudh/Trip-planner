/**
 * Font size that makes a Malayalam title fill the line without overflowing.
 * Measured: Noto Sans Malayalam ExtraBold runs ~0.77em per UTF-16 unit.
 */
export function fitMl(text: string, max = "6rem", gutter = "2.5rem") {
  return `min(${max}, calc((100vw - ${gutter}) / ${(text.length * 0.8).toFixed(2)}))`;
}
