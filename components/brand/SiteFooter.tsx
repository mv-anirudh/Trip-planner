import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { Ml } from "@/components/ui/Ml";
import { SITE } from "@/lib/site";
import { CoffeeLink } from "./CoffeeLink";
import { LogoLink } from "./Logo";

/** Green hills close every page, like the end of a reel. */
export function SiteFooter({ stickyGap = false, coffee = true }: { stickyGap?: boolean; coffee?: boolean }) {
  const link = "inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 transition-colors hover:bg-paper/10";
  return (
    <footer className={`grain on-dark relative mt-24 bg-green-deep text-paper ${stickyGap ? "pb-24 md:pb-0" : ""}`}>
      <svg viewBox="0 0 1200 60" preserveAspectRatio="none" className="absolute inset-x-0 bottom-[calc(100%-1px)] h-8 w-full sm:h-12" aria-hidden="true">
        <path d="M0 60V38C120 12 240 4 380 22S620 52 760 30 1010 0 1200 26V60Z" fill="#1e7a52" />
        <path d="M0 60V46C160 30 300 26 450 40S720 56 880 42 1090 28 1200 40V60Z" fill="#165e3f" />
      </svg>
      <div className="mx-auto grid max-w-5xl gap-8 px-5 pt-8 pb-10 sm:px-6 md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <LogoLink tone="light" />
          <p className="mt-2 max-w-[34ch] text-[0.9375rem] leading-snug text-paper/85">
            <Ml>{SITE.nameMl}</Ml>: trip plans from the reels. Free to use, free to share.
          </p>
        </div>
        {coffee && <CoffeeLink />}
      </div>
      <div className="mx-auto flex max-w-5xl flex-col gap-3 border-t border-paper/15 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-4">
        <nav aria-label="Footer" className="-mx-3 flex flex-wrap gap-x-1 text-[0.9375rem] font-bold sm:mx-0">
          <Link href="/trips" className={link}>All trips</Link>
          <Link href="/treks" className={link}>Treks</Link>
          <Link href="/holidays" className={link}>Holidays</Link>
          <Link href="/about" className={link}>About</Link>
          <Link href="/faq" className={link}>FAQ</Link>
          <Link href="/contact" className={link}>Contact</Link>
          <Link href="/privacy" className={link}>Privacy</Link>
          <Link href="/terms" className={link}>Terms</Link>
          <a href={SITE.instagram} rel="noopener" className={link}>
            <Icon name="instagram" size={18} /> Instagram
          </a>
          {SITE.youtube && (
            <a href={SITE.youtube} rel="noopener" className={link}>
              <Icon name="youtube" size={18} /> YouTube
            </a>
          )}
        </nav>
        <p className="text-sm text-paper/75">Sample plans for reference. Prices are approximate.</p>
      </div>
    </footer>
  );
}
