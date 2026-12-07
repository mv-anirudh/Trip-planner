import { Icon } from "@/components/ui/Icon";
import { ev } from "@/lib/track";
import type { PdfInfo } from "@/lib/pdf";

/** One label everywhere, so the button reads the same wherever the reader meets it. */
export const PDF_LABEL = "Save the plan (PDF)";

/**
 * Attributes for a PDF link. A file on this site downloads in place, so Back returns to the plan;
 * a share link (Drive, short link) can't, so it opens in a new tab.
 */
export function pdfAttrs(pdf: PdfInfo, from: string, trip: string) {
  return {
    href: pdf.href,
    ...(pdf.hosted ? { download: true } : { target: "_blank", rel: "noopener" }),
    ...ev("Download PDF", { from, trip }),
  };
}

/** A quiet one-line link for the top of the page. */
export function PdfLine({ pdf, from, trip }: { pdf: PdfInfo; from: string; trip: string }) {
  return (
    <p className="no-print mt-3 text-center">
      <a {...pdfAttrs(pdf, from, trip)} className="inline-flex min-h-11 items-center gap-1.5 font-bold text-green-deep underline decoration-2 underline-offset-4 hover:text-green">
        <Icon name="download" size={18} /> {PDF_LABEL}
        {pdf.size && <span className="font-semibold text-ink-soft no-underline">· {pdf.size}</span>}
      </a>
    </p>
  );
}
