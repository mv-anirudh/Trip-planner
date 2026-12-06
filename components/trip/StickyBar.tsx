import { Icon } from "@/components/ui/Icon";
import type { Trip } from "@/lib/schema";
import { ev } from "@/lib/track";
import { pdfInfo } from "@/lib/pdf";
import { pdfAttrs } from "./PdfLink";
import { reelHref } from "./ReelLinks";
import { ShareButton } from "./Share";

/** Mobile bottom bar: the things people came to do. */
export function StickyBar({ trip, shareUrl }: { trip: Trip; shareUrl: string }) {
  const pdf = pdfInfo(trip.pdf);
  return (
    <div className="no-print on-dark fixed inset-x-0 bottom-0 z-50 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden">
      <nav aria-label="Share this trip" className="mx-auto flex max-w-md gap-2 rounded-full bg-ink p-1.5 shadow-[0_14px_30px_-10px_rgb(0_0_0/0.6)]">
        <ShareButton
          title={trip.title}
          text={trip.shareText}
          path={`/${trip.slug}`}
          fallbackUrl={shareUrl}
          from="bottom bar"
          className="inline-flex min-h-12 flex-[1.5] items-center justify-center gap-1.5 rounded-full bg-sun px-3 text-[0.875rem] leading-tight font-extrabold whitespace-nowrap text-ink active:scale-[0.97]"
        >
          <Icon name="whatsapp" size={18} className="shrink-0" /> Share<span className="hidden min-[400px]:inline"> with friends</span>
        </ShareButton>
        <a href={reelHref(trip)} rel="noopener" {...ev("Watch reel", { from: "bottom bar" })} className="inline-flex min-h-12 flex-1 items-center justify-center gap-1.5 rounded-full px-2 text-[0.875rem] font-bold whitespace-nowrap text-paper active:scale-[0.97]">
          <Icon name="play" size={18} className="shrink-0" /> Reel
        </a>
        {pdf && (
          <a {...pdfAttrs(pdf, "bottom bar", trip.slug)} className="inline-flex min-h-12 flex-1 items-center justify-center gap-1.5 rounded-full bg-paper px-2 text-[0.875rem] font-extrabold whitespace-nowrap text-ink active:scale-[0.97]">
            <Icon name="download" size={18} className="shrink-0" /> PDF
          </a>
        )}
      </nav>
    </div>
  );
}
