import { describe, expect, it } from "vitest";
import { pdfInfo } from "@/lib/pdf";
import { allTreks } from "@/lib/treks";

describe("trek guides", () => {
  for (const t of allTreks()) {
    const g = t.guide;
    if (!g) continue;
    it(`${t.slug}: stops sit on the map and the PDF exists`, () => {
      const [[w, s], [e, n]] = g.route.bounds;
      for (const p of [...g.route.stops, ...g.route.marks]) {
        expect(p.lon).toBeGreaterThan(w);
        expect(p.lon).toBeLessThan(e);
        expect(p.lat).toBeGreaterThan(s);
        expect(p.lat).toBeLessThan(n);
      }
      if (g.pdf) expect(pdfInfo(g.pdf)?.size).toBeTruthy();
    });
  }
});
