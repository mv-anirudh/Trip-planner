/**
 * Font size that makes a Malayalam title fill the line without overflowing.
 * Measured: Noto Sans Malayalam ExtraBold runs ~0.77em per UTF-16 unit. ഹ and ൽ are far wider (പഹൽഗാം
 * runs ~5.8em for its 6 units), so each counts as 1.7.
 */
export function fitMl(text: string, max = "6rem", gutter = "2.5rem") {
  return `min(${max}, calc((100vw - ${gutter}) / ${((text.length + (text.match(/[ഹൽ]/g)?.length ?? 0) * 0.7) * 0.8).toFixed(2)}))`;
}
