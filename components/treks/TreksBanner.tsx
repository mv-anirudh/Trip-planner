import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { Ml } from "@/components/ui/Ml";
import type { Trek } from "@/lib/trekSchema";

/** The home page's door into the treks section: misty blue, a row of peaks, the lead trek named. */
export function TreksBanner({ lead }: { lead?: Trek }) {
  if (!lead) return null;
  return (
    <Link
      href="/treks"
      className="group grain on-dark relative block overflow-hidden rounded-[28px] text-paper shadow-[0_18px_40px_-24px_rgb(29_27_24/0.6)] transition-transform duration-300 ease-[var(--ease-out-expo)] hover:-translate-y-1"
      style={{ background: "linear-gradient(180deg, #2f6f8f 0%, #5f9bb5 100%)" }}
    >
      <svg viewBox="0 0 600 120" preserveAspectRatio="xMaxYMax slice" className="absolute inset-x-0 bottom-0 h-20 w-full sm:inset-0 sm:h-full" aria-hidden="true">
        <circle cx="470" cy="38" r="20" fill="#fff6cf" opacity="0.9" />
        <path d="M200 120 L300 52 L340 74 L410 22 L470 70 L520 48 L600 96 V120Z" fill="#7f97a8" />
        <path d="M260 120 C330 92 380 100 440 84 S560 98 600 90 V120Z" fill="#4f7a74" />
        <path d="M0 120 C120 108 300 112 420 104 S560 110 600 106 V120Z" fill="#2f5e4c" />
      </svg>
      <div className="relative z-[2] flex flex-col gap-1 p-5 pb-20 sm:p-6 sm:pr-48">
        <p className="text-sm font-extrabold tracking-wide text-sun uppercase">New section</p>
        <p className="font-poster text-[clamp(2rem,9vw,2.8rem)] leading-none">Treks</p>
        <p className="max-w-[40ch] leading-snug font-semibold">
          {lead.name}: booking, day plan, packing and training, all in one place.
        </p>
        <Ml className="font-bold text-paper/85">{lead.hookMl}</Ml>
        <span className="mt-2 inline-flex items-center gap-1.5 font-extrabold underline decoration-sun decoration-2 underline-offset-4">
          See the treks <Icon name="arrow" size={17} />
        </span>
      </div>
    </Link>
  );
}
