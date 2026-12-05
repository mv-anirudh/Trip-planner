import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SITE } from "@/lib/site";
import type { Trip } from "@/lib/schema";
import { ev } from "@/lib/track";

/** Where "Watch the reel" goes: the trip's first reel, or the channel until one is added. */
export function reelHref(trip: Trip) {
  return trip.reels[0]?.url ?? SITE.instagram;
}

export function ReelLinks({ trip }: { trip: Trip }) {
  const reels = trip.reels.length
    ? trip.reels
    : [{ platform: "instagram" as const, url: SITE.instagram, title: `Watch the reels on ${SITE.handle}` }];
  return (
    <section aria-labelledby="reels">
      <SectionHeading id="reels" en="Watch the reels" ml="റീൽസ് കാണാം" />
      <ul className="grid gap-3 sm:grid-cols-2">
        {reels.map((r) => (
          <li key={r.url}>
            <a href={r.url} rel="noopener" {...ev("Watch reel", { from: "reels section" })} className="group flex min-h-20 items-center gap-4 rounded-[24px] bg-ink p-4 text-paper transition-transform hover:-translate-y-0.5">
              <span className="grid size-14 shrink-0 -rotate-3 place-items-center rounded-2xl bg-red text-white transition-transform group-hover:rotate-0" aria-hidden="true">
                <Icon name={r.platform} size={28} />
              </span>
              <span className="min-w-0">
                <span className="block leading-snug font-bold">{r.title}</span>
                <span className="mt-0.5 flex items-center gap-1 text-sm font-semibold text-sun">
                  {r.platform === "instagram" ? "Instagram" : "YouTube"} <Icon name="arrow" size={15} />
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
      {trip.reels.length > 0 && (
        <p className="mt-4">
          <a href={SITE.instagram} rel="noopener" {...ev("Instagram")} className="inline-flex min-h-11 items-center gap-2 font-bold underline decoration-2 underline-offset-4">
            <Icon name="instagram" size={18} /> More trips on {SITE.handle}
          </a>
        </p>
      )}
    </section>
  );
}
