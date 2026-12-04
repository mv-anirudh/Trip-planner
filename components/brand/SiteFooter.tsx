import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { Ml } from "@/components/ui/Ml";
import { SITE } from "@/lib/site";
import { LogoLink } from "./Logo";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-line">
      <div className="mx-auto flex max-w-5xl flex-col gap-5 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <LogoLink />
          <p className="mt-1 text-sm text-ink-soft">
            <Ml>{SITE.nameMl}</Ml> · Trip plans from the reels.
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-1 gap-y-1 text-[0.9375rem] font-bold">
          <Link href="/#trips" className="inline-flex min-h-11 items-center rounded-full px-3 hover:bg-paper">All trips</Link>
          <Link href="/about" className="inline-flex min-h-11 items-center rounded-full px-3 hover:bg-paper">About</Link>
          <a href={SITE.instagram} rel="noopener" className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 hover:bg-paper">
            <Icon name="instagram" size={18} /> Instagram
          </a>
          {SITE.youtube && (
            <a href={SITE.youtube} rel="noopener" className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 hover:bg-paper">
              <Icon name="youtube" size={18} /> YouTube
            </a>
          )}
        </nav>
      </div>
    </footer>
  );
}
