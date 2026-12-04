import Link from "next/link";
import { Kuttan } from "@/components/brand/Kuttan";
import { LogoLink } from "@/components/brand/Logo";
import { Icon } from "@/components/ui/Icon";
import { Ml } from "@/components/ui/Ml";
import { publishedTrips } from "@/lib/trips";

export default function NotFound() {
  const trips = publishedTrips();
  return (
    <div className="grain min-h-svh" style={{ background: "linear-gradient(180deg, #fbdca8 0%, #f7eed6 60%)" }}>
      <div className="mx-auto max-w-5xl px-4 pt-3 sm:px-6">
        <LogoLink />
      </div>
      <main className="relative z-[2] mx-auto flex max-w-3xl flex-col items-start px-5 pt-10 pb-16 sm:px-6">
        <Kuttan pose="idle" className="h-44 w-auto" />
        <p className="mt-4 inline-block -rotate-2 rounded-md bg-ink px-3 py-1 text-sun">
          <Ml className="font-poster-ml text-2xl">വഴി തെറ്റി!</Ml>
        </p>
        <h1 className="mt-3 font-poster text-[clamp(2.6rem,12vw,4.5rem)]">This page isn&apos;t on the map</h1>
        <p className="mt-3 max-w-[40ch] text-lg">The link may be old or mistyped. Pick a trip below instead.</p>
        <ul className="mt-6 flex w-full flex-col gap-2.5">
          {trips.map((t) => (
            <li key={t.slug}>
              <Link href={`/${t.slug}`} className="flex min-h-14 items-center justify-between gap-3 rounded-2xl bg-paper px-5 py-3 font-bold hover:bg-white">
                <span>
                  {t.title} <span className="block text-sm font-semibold text-ink-soft">{t.tagline}</span>
                </span>
                <Icon name="arrow" size={18} className="shrink-0" />
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/" className="mt-6 inline-flex min-h-12 items-center rounded-full bg-ink px-6 font-bold text-sun">
          All trips
        </Link>
      </main>
    </div>
  );
}
