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

/** A full-width pill for the middle of the page: offered right after the reader has the numbers they wanted. */
export function PdfCard({ pdf, from, trip }: { pdf: PdfInfo; from: string; trip: string }) {
  return (
    <a
      {...pdfAttrs(pdf, from, trip)}
      className="no-print mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-ink px-5 text-base font-bold text-sun shadow-[0_10px_22px_-12px_rgb(29_27_24/0.6)] transition-[transform,background-color] duration-150 hover:bg-ink-soft active:scale-[0.97] sm:w-auto"
    >
      <Icon name="download" /> {PDF_LABEL}
      {pdf.size && <span className="font-semibold opacity-75">· {pdf.size}</span>}
    </a>
  );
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
