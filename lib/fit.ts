/**
 * Font size that makes a Malayalam title fill the line without overflowing.
 * Measured: Noto Sans Malayalam ExtraBold runs ~0.77em per UTF-16 unit. ഹ and ൽ are far wider (പഹൽഗാം
 * runs ~5.8em for its 6 units), so each counts as 1.7. ആ and ഡ are wider still (ആൻഡമാൻ runs ~7.1em for its
 * 6 units), so each counts as 2.5. The pair ർണ makes ഗോകർണ run ~5.8em for its 5 units, so it adds 2.3.
 */
export function fitMl(text: string, max = "6rem", gutter = "2.5rem") {
  return `min(${max}, calc((100vw - ${gutter}) / ${((text.length + (text.match(/[ഹൽ]/g)?.length ?? 0) * 0.7 + (text.match(/[ആഡ]/g)?.length ?? 0) * 1.5 + (text.match(/ർണ/g)?.length ?? 0) * 2.3) * 0.8).toFixed(2)}))`;
}
