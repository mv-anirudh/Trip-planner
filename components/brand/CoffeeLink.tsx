import { Reveal } from "@/components/ui/Reveal";
import { SITE } from "@/lib/site";
import { ev } from "@/lib/track";

/**
 * "Buy Kuttan a coffee": a cup whose steam rises. It plays a few times when the
 * footer comes into view, and again whenever the button is hovered or focused.
 */
export function CoffeeLink({ size = "md" }: { size?: "md" | "lg" }) {
  if (!SITE.coffee) return null;
  const big = size === "lg";
  return (
    <Reveal kind="stamp" threshold={0.6} className="inline-block">
      <a
        href={SITE.coffee}
        rel="noopener"
        {...ev("Coffee")}
        className={`coffee group relative inline-flex items-center gap-3 rounded-full bg-sun font-extrabold text-ink shadow-[0_10px_24px_-12px_rgb(0_0_0/0.6)] transition-[transform,box-shadow] duration-200 ease-out hover:shadow-[0_14px_28px_-12px_rgb(0_0_0/0.65)] active:scale-[0.97] ${
          big ? "min-h-16 py-2 pr-7 pl-3 text-lg" : "min-h-14 py-1.5 pr-6 pl-2.5"
        }`}
      >
        <span className={`coffee-cup relative grid shrink-0 place-items-center rounded-full bg-paper ${big ? "size-12" : "size-10"}`} aria-hidden="true">
          <svg viewBox="0 0 40 40" className={big ? "size-10" : "size-8"} fill="none" strokeLinecap="round" strokeLinejoin="round">
            {/* steam */}
            <path className="steam" style={{ animationDelay: "0ms" }} d="M15 14c-2-2.5 2-4 0-7" stroke="#b3311d" strokeWidth="2" />
            <path className="steam" style={{ animationDelay: "260ms" }} d="M20 14c-2-2.5 2-4 0-7" stroke="#b3311d" strokeWidth="2" />
            <path className="steam" style={{ animationDelay: "520ms" }} d="M25 14c-2-2.5 2-4 0-7" stroke="#b3311d" strokeWidth="2" />
            {/* cup, saucer, handle */}
            <path d="M10 17h20v6a8 8 0 0 1-8 8h-4a8 8 0 0 1-8-8Z" fill="#1e7a52" />
            <path d="M30 19h1.5a3.5 3.5 0 0 1 0 7H29" stroke="#1e7a52" strokeWidth="2.4" />
            <path d="M7 34h26" stroke="#1d1b18" strokeWidth="2.4" />
            <path d="M14 21h8" stroke="#f7eed6" strokeWidth="1.8" opacity=".7" />
          </svg>
        </span>
        <span className="leading-tight">
          Buy Kuttan a coffee
          <span className={`block font-semibold text-ink/75 ${big ? "text-sm" : "text-[0.8125rem]"}`}>Keeps the plans free</span>
        </span>
      </a>
    </Reveal>
  );
}
