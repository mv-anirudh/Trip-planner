import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { Ml } from "@/components/ui/Ml";
import type { CertaintyT, Trek } from "@/lib/trekSchema";

const LEVELS = { easy: 1, moderate: 2, hard: 3 } as const;

/** Three little peaks, filled up to the trek's level. */
export function Level({ level, tone = "ink" }: { level: Trek["level"]; tone?: "ink" | "light" }) {
  const n = LEVELS[level];
  const on = tone === "light" ? "fill-sun" : "fill-red";
  const off = tone === "light" ? "fill-paper/25" : "fill-line";
  return (
    <span className="inline-flex items-center gap-1.5">
      <svg viewBox="0 0 42 14" className="h-3.5 w-auto" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M${i * 14} 14 L${i * 14 + 6} 2 L${i * 14 + 12} 14Z`} className={i < n ? on : off} />
        ))}
      </svg>
      <span className="capitalize">{level}</span>
    </span>
  );
}

const CERTAINTY: Record<CertaintyT, { label: string; cls: string }> = {
  verified: { label: "Checked", cls: "bg-green/15 text-green-deep" },
  reported: { label: "Reported, confirm", cls: "bg-orange/25 text-[#7a4a06]" },
  estimate: { label: "Our estimate", cls: "bg-orange/25 text-[#7a4a06]" },
  unknown: { label: "No current figure", cls: "bg-warn text-red-deep" },
};

/** How sure we are of a fee: checked against an official or news source, reported by guides, or nothing found. */
export function Certainty({ status, tone = "ink" }: { status: CertaintyT; tone?: "ink" | "light" }) {
  const c = CERTAINTY[status];
  // on a dark card every badge is the same pale chip, with the label carrying the meaning
  const cls = tone === "light" ? "bg-paper text-ink" : c.cls;
  return <span className={`inline-block rounded-full px-2 py-0.5 text-[0.6875rem] font-extrabold tracking-wide whitespace-nowrap uppercase [text-shadow:none] ${cls}`}>{c.label}</span>;
}

/** One trek in the list: name, height, the essentials and where it links. */
export function TrekCard({ t, href }: { t: Trek; href: string }) {
  return (
    <Link
      href={href}
      className="group flex h-full flex-col rounded-[28px] bg-paper p-5 shadow-[0_18px_40px_-30px_rgb(29_27_24/0.5)] transition-transform duration-300 ease-[var(--ease-out-expo)] hover:-translate-y-1"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className={`font-poster leading-none break-words ${t.name.length > 11 ? "text-[clamp(1.375rem,7vw,2rem)]" : "text-[2rem]"}`}>{t.name}</h3>
          <Ml className="mt-1 block font-bold text-green-deep">{t.nameMl}</Ml>
        </div>
        <span className="shrink-0 rounded-full bg-ink px-2.5 py-1 text-sm font-extrabold text-sun tabular-nums">{t.heightM.toLocaleString("en-IN")} m</span>
      </div>
      <p className="mt-1 flex items-center gap-1 text-sm font-semibold text-ink-soft">
        <Icon name="pin" size={15} /> {t.region}
      </p>
      <p className="mt-3 leading-snug">{t.hook}</p>
      <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 border-t border-line pt-4 text-sm">
        <div>
          <dt className="font-bold text-ink-soft">Length</dt>
          <dd className="font-semibold">{t.length}</dd>
        </div>
        <div>
          <dt className="font-bold text-ink-soft">Level</dt>
          <dd className="font-semibold">
            <Level level={t.level} />
          </dd>
        </div>
        <div className="col-span-2">
          <dt className="font-bold text-ink-soft">{t.tripSlug ? "Whole trip budget" : "Fee"}</dt>
          <dd className="flex flex-wrap items-center gap-x-2 gap-y-1 font-semibold">
            {t.fee.text}{" "}
            {t.tripSlug ? (
              <span className="inline-block rounded-full bg-orange/25 px-2 py-0.5 text-[0.6875rem] font-extrabold tracking-wide whitespace-nowrap text-[#7a4a06] uppercase">Estimate</span>
            ) : (
              <Certainty status={t.fee.status} />
            )}
          </dd>
        </div>
      </dl>
      <span className="mt-auto flex items-center gap-1.5 pt-5 font-extrabold text-green-deep group-hover:text-green">
        {t.tripSlug ? "Open the full trip plan" : t.guide ? "Open the full guide" : "Open the trek"} <Icon name="arrow" size={17} />
      </span>
    </Link>
  );
}
