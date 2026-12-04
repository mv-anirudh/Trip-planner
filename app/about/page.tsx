import type { Metadata } from "next";
import { Kuttan } from "@/components/brand/Kuttan";
import { LogoLink } from "@/components/brand/Logo";
import { SiteFooter } from "@/components/brand/SiteFooter";
import { Icon } from "@/components/ui/Icon";
import { Ml } from "@/components/ui/Ml";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "Kuttante Koode makes short Malayalam reels that turn a trip into a plan you can follow.",
  alternates: { canonical: "/about" },
};

export default function About() {
  return (
    <>
      <div className="mx-auto max-w-5xl px-4 pt-3 sm:px-6">
        <LogoLink />
      </div>
      <main className="mx-auto max-w-3xl px-5 pt-10 sm:px-6">
        <div className="flex items-end gap-4">
          <h1 className="flex-1">
            <span className="font-poster block text-[clamp(3rem,16vw,5.5rem)]">About</span>
            <Ml className="font-poster-ml block text-2xl text-green-deep">{SITE.nameMl}</Ml>
          </h1>
          <Kuttan className="h-36 w-auto shrink-0 sm:h-44" />
        </div>
        <div className="mt-8 flex max-w-[62ch] flex-col gap-4 text-lg leading-relaxed">
          <p>
            <strong>{SITE.name}</strong> makes short Malayalam reels that turn a trip into a plan you can actually follow: where to sleep, what time to leave, and what it
            costs. Kuttan is the traveller in the reels.
          </p>
          <p>
            Every plan on this site goes with a reel. The plans are researched for season, closures and prices, so you get a solid starting point. Prices are
            estimates, so confirm bookings and road conditions before you go.
          </p>
          <p>Found something out of date? Send a DM on Instagram and the plan gets fixed.</p>
        </div>
        <ul className="mt-8 flex flex-wrap gap-3">
          <li>
            <a href={SITE.instagram} rel="noopener" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-5 font-bold text-sun">
              <Icon name="instagram" /> Instagram {SITE.handle}
            </a>
          </li>
          {SITE.youtube && (
            <li>
              <a href={SITE.youtube} rel="noopener" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-red-deep px-5 font-bold text-white">
                <Icon name="youtube" /> YouTube
              </a>
            </li>
          )}
        </ul>
      </main>
      <SiteFooter />
    </>
  );
}
