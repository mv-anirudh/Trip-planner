import Link from "next/link";
import type { CSSProperties } from "react";
import { LogoLink } from "@/components/brand/Logo";
import { HeroScene } from "@/components/scenery/HeroScene";
import { Icon } from "@/components/ui/Icon";
import { Ml } from "@/components/ui/Ml";
import { Pill } from "@/components/ui/Pill";
import { Reveal } from "@/components/ui/Reveal";
import { HillEdge } from "@/components/scenery/HillEdge";
import type { Trip } from "@/lib/schema";
import { ShareButton } from "./Share";
import { reelHref } from "./ReelLinks";
import { fitMl } from "@/lib/fit";
import { ev } from "@/lib/track";

const TILTS = [-2.5, 1.5, -1, 2];


export function Hero({ trip, shareUrl }: { trip: Trip; shareUrl: string }) {
  const light = trip.scene !== "tea";
  const [first, ...rest] = trip.places;
  return (
    <header
      className={`grain relative overflow-hidden ${light ? "on-dark text-paper" : "text-ink"}`}
      style={{ background: `linear-gradient(180deg, ${trip.heroGradient[0]} 0%, ${trip.heroGradient[1]} 78%)` } as CSSProperties}
    >
      <Reveal kind="loop" className="absolute inset-x-0 bottom-0 h-[min(78vw,460px)] md:h-[58%]">
        <HeroScene scene={trip.scene} />
      </Reveal>
      <HillEdge />

      <div className="relative z-[2] mx-auto flex max-w-5xl items-center justify-between px-4 pt-3 sm:px-6">
        <LogoLink tone={light ? "light" : "ink"} />
        {/* scroll={false}: the home page glides down to the trips itself (TripsArrival) */}
        <Link
          href="/#trips"
          scroll={false}
          className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-paper py-1 pr-4 pl-3 text-sm font-extrabold text-ink shadow-[0_8px_18px_-8px_rgb(0_0_0/0.5)] transition-transform duration-200 ease-[var(--ease-out-expo)] hover:-translate-y-0.5 active:scale-[0.97]"
        >
          <Icon name="back" size={16} /> All trips
        </Link>
      </div>

      <div className="hero-copy relative z-[2] mx-auto max-w-5xl px-5 pt-7 pb-[min(70vw,400px)] sm:px-6 md:pt-12 md:pb-[30%] lg:pb-[24%]">
        <h1 className="max-w-3xl" style={{ "--d": 0 } as CSSProperties}>
          <Ml className="font-poster-ml block" style={{ fontSize: fitMl(first.nameMl) }}>{first.nameMl}</Ml>
          <span className="font-poster mt-1 block text-[clamp(2rem,10vw,4.5rem)]">
            {first.name}
            {rest.map((p) => (
              <span key={p.name} className="block text-[0.62em]">
                + {p.name} <Ml className="font-poster-ml normal-case">· {p.nameMl}</Ml>
              </span>
            ))}
            {trip.titleSuffix && <span className="block text-[0.62em]">{trip.titleSuffix}</span>}
          </span>
          <span className="sr-only">: {trip.tagline}</span>
        </h1>
        <p className="mt-4 max-w-[34ch] text-[1.0625rem] leading-snug font-semibold sm:text-xl" style={{ "--d": 1 } as CSSProperties}>
          {trip.hook}
        </p>
        <ul className="mt-5 flex max-w-xl flex-wrap gap-2" aria-label="Trip facts" style={{ "--d": 2 } as CSSProperties}>
          {trip.chips.map((c, i) => (
            <li key={c.text}>
              <Pill icon={c.icon} tone={c.icon === "budget" ? "ink" : "paper"} tilt={TILTS[i % TILTS.length]} delay={i}>
                {c.text}
              </Pill>
            </li>
          ))}
        </ul>
        <div className="no-print mt-7 hidden gap-3 md:flex" style={{ "--d": 3 } as CSSProperties}>
          <ShareButton title={trip.title} text={trip.shareText} path={`/${trip.slug}`} fallbackUrl={shareUrl} from="hero" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-6 font-bold text-sun transition-transform hover:-translate-y-0.5">
            <Icon name="share" /> Share with your friends
          </ShareButton>
          <a href={reelHref(trip)} {...ev("Watch reel", { from: "hero" })} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-paper px-6 font-bold text-ink transition-transform hover:-translate-y-0.5">
            <Icon name="play" /> Watch the reel
          </a>
        </div>
      </div>
    </header>
  );
}
