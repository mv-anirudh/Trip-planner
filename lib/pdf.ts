import "server-only";
import { statSync } from "node:fs";
import path from "node:path";

export type PdfInfo = {
  href: string;
  /** Hosted on this site: it can download in place. Anything else (a share link) opens in a new tab. */
  hosted: boolean;
  /** "290 KB" or "1.2 MB" for a hosted file, so readers know what they're getting. */
  size?: string;
};

/** What the PDF buttons need for a trip's `pdf` value, or null when the trip has none. */
export function pdfInfo(pdf: string | undefined): PdfInfo | null {
  if (!pdf) return null;
  if (!pdf.startsWith("/pdf/")) return { href: pdf, hosted: false };
  try {
    const bytes = statSync(path.join(process.cwd(), "public", pdf)).size;
    return { href: pdf, hosted: true, size: bytes >= 1_000_000 ? `${(bytes / 1_000_000).toFixed(1)} MB` : `${Math.round(bytes / 1000)} KB` };
  } catch {
    return { href: pdf, hosted: true };
  }
}
