import { Kuttan } from "@/components/brand/Kuttan";
import { Ml } from "@/components/ui/Ml";
import { teaRows } from "@/components/scenery/shapes";
import { pdfInfo } from "@/lib/pdf";
import type { Trip } from "@/lib/schema";
import { ShareRow } from "./Share";

export function EndCard({ trip, shareUrl }: { trip: Trip; shareUrl: string }) {
  const rows = teaRows({ y: 40, rows: 4, seed: 4, gap: 26, x0: -40, x1: 1240 });
  return (
    <section aria-labelledby="endcard" className="grain on-dark relative overflow-hidden rounded-[32px] bg-green text-paper">
      <svg viewBox="0 0 1200 150" preserveAspectRatio="xMidYMax slice" className="absolute inset-x-0 bottom-0 h-28 w-full" aria-hidden="true">
        {rows.map((r, i) => <path key={i} d={r.d} fill={r.dark ? "#165e3f" : "#1a6d49"} />)}
      </svg>
      <Kuttan className="pointer-events-none absolute right-1 bottom-3 h-52 w-auto sm:right-8 sm:h-60" />
      <div className="relative z-[2] px-5 pt-7 pb-36 sm:px-8 sm:pb-24">
        <p className="mb-3 inline-block -rotate-2 rounded-md bg-sun px-3 py-1 text-ink">
          <Ml className="font-poster-ml text-xl">കൂട്ടുകാർക്ക് അയച്ചേക്ക്</Ml>
        </p>
        <h2 id="endcard" className="max-w-[16ch] font-poster text-[clamp(2.4rem,11vw,3.8rem)]">
          Planning this with your friends?
        </h2>
        <p className="mt-3 mb-6 max-w-[30ch] text-lg leading-snug font-semibold">Send it to the friend who&apos;ll actually come.</p>
        <ShareRow title={trip.title} text={trip.shareText} path={`/${trip.slug}`} fallbackUrl={shareUrl} pdf={pdfInfo(trip.pdf)} trip={trip.slug} />
      </div>
    </section>
  );
}
