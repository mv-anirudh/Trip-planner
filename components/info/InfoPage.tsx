import type { ReactNode } from "react";
import { SiteFooter } from "@/components/brand/SiteFooter";
import { SiteHeader } from "@/components/brand/SiteHeader";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** A plain reading page: header, title, one column of text. */
export function InfoPage({ id, en, ml, updated, children }: { id: string; en: string; ml: string; updated?: string; children: ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main id="main" className="mx-auto max-w-3xl px-5 pt-6 sm:px-6 sm:pt-10">
        <SectionHeading as="h1" id={id} en={en} ml={ml} />
        {updated && <p className="-mt-2 mb-6 text-sm font-semibold text-ink-soft">Updated {updated}</p>}
        <div className="flex max-w-[65ch] flex-col gap-8 text-lg leading-relaxed">{children}</div>
      </main>
      <SiteFooter />
    </>
  );
}

export function InfoSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-xl font-extrabold">{title}</h2>
      {children}
    </section>
  );
}

export const infoLink = "font-bold underline decoration-2 underline-offset-4";

export const infoList = "flex list-disc flex-col gap-2 pl-6";
