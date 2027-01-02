import Link from "next/link";
import type { CSSProperties } from "react";
import { Ml } from "@/components/ui/Ml";
import { Reveal } from "@/components/ui/Reveal";

type Peak = { slug: string; href: string; name: string; nameMl: string; heightM: number; outside: boolean };

/**
 * The treks as a row of peaks drawn to the same scale, tallest wins. Each peak rises from the
 * ground when the chart scrolls into view. Heights are the published summit heights.
 */
export function HeightChart({ peaks }: { peaks: Peak[] }) {
  const sorted = [...peaks].sort((a, b) => a.heightM - b.heightM);
  const top = Math.max(...sorted.map((p) => p.heightM));
  const ceiling = Math.ceil(top / 1000) * 1000;
  const H = 260;
  const lines = Array.from({ length: ceiling / 1000 + 1 }, (_, i) => i * 1000);
  return (
    <Reveal kind="rise" threshold={0.2} className="height-chart rounded-[28px] bg-paper p-4 pb-3 shadow-[0_18px_40px_-30px_rgb(29_27_24/0.5)] sm:p-6">
      <div className="relative" style={{ height: H }}>
        {lines.map((m) => (
          <div key={m} className="absolute inset-x-0 border-t border-dashed border-line" style={{ bottom: (m / ceiling) * H }}>
            <span className="absolute -top-2.5 left-0 bg-paper pr-1.5 text-xs font-bold text-ink-soft tabular-nums">{m === 0 ? "0 m" : `${(m / 1000).toLocaleString("en-IN")}k m`}</span>
          </div>
        ))}
        <ul className="absolute inset-0 flex items-end gap-1 pl-10 sm:gap-3 sm:pl-12">
          {sorted.map((p, i) => {
            const h = (p.heightM / ceiling) * H;
            return (
              <li key={p.slug} className="relative flex h-full min-w-0 flex-1 items-end justify-center">
                <Link
                  href={p.href}
                  className="peak group relative block w-full focus-visible:outline-offset-4"
                  style={{ height: h, "--d": i } as CSSProperties}
                  aria-label={`${p.name}, ${p.heightM.toLocaleString("en-IN")} m`}
                >
                  <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden="true">
                    <path d="M0 100 L38 8 Q50 -4 62 8 L100 100Z" className={p.outside ? "fill-[#7f97a8]" : "fill-green"} />
                    <path d="M50 2 Q56 4 62 8 L100 100 H60Z" className={p.outside ? "fill-[#5f7a8e]" : "fill-green-deep"} />
                    {p.outside && <path d="M38 8 Q50 -4 62 8 L70 26 L58 20 L50 28 L42 20 L30 26Z" fill="#fffaee" />}
                  </svg>
                  <span className="absolute -top-7 left-1/2 -translate-x-1/2 rounded-full bg-ink px-1.5 py-0.5 text-[0.625rem] font-extrabold whitespace-nowrap text-sun tabular-nums transition-transform group-hover:-translate-y-0.5 sm:px-2 sm:text-xs">
                    {p.heightM.toLocaleString("en-IN")}
                    <span className="max-sm:hidden"> m</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
      <ul className="mt-2 flex gap-1 pl-10 sm:gap-3 sm:pl-12">
        {sorted.map((p) => (
          <li key={p.slug} className="flex min-w-0 flex-1 justify-center leading-tight sm:block sm:text-center">
            <Link href={p.href} className="block text-[0.8125rem] font-extrabold whitespace-nowrap hover:text-green-deep max-sm:rotate-180 max-sm:[writing-mode:vertical-rl] sm:text-sm sm:whitespace-normal">
              {p.name}
            </Link>
            <Ml className="hidden text-xs font-bold text-green-deep sm:block">{p.nameMl}</Ml>
          </li>
        ))}
      </ul>
      <p className="mt-3 flex items-center gap-2 text-xs font-semibold text-ink-soft">
        <span className="inline-block size-3 rounded-sm bg-green" aria-hidden="true" /> In Kerala
        {sorted.some((p) => p.outside) && (
          <>
            <span className="ml-3 inline-block size-3 rounded-sm bg-[#7f97a8]" aria-hidden="true" /> Outside Kerala
          </>
        )}
      </p>
    </Reveal>
  );
}
