"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogoLink } from "./Logo";

const LINKS = [
  { href: "/trips", label: "Trips" },
  { href: "/treks", label: "Treks" },
  { href: "/holidays", label: "Holidays" },
  { href: "/about", label: "About" },
];

/** The same top bar on every listing and information page. It takes its colour from the sky behind it. */
export function SiteHeader({ tone = "ink" }: { tone?: "ink" | "light" | "inherit" }) {
  const path = usePathname();
  return (
    <div className={`mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-2 px-4 pt-3 sm:px-6 ${{ light: "text-paper", ink: "text-ink", inherit: "" }[tone]}`}>
      <LogoLink tone="inherit" compact />
      <nav aria-label="Sections" className="-mr-2 flex items-center">
        {LINKS.map((l) => {
          const here = path === l.href;
          return (
            <Link
              key={l.href}
              href={l.href}
              aria-current={here ? "page" : undefined}
              className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-full px-1.5 text-sm font-bold decoration-2 underline-offset-4 hover:underline active:opacity-70 sm:px-3 ${here ? "underline" : ""}`}
            >
              {l.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
