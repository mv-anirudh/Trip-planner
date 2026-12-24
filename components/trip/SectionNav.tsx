"use client";

import { useEffect, useState } from "react";

/** Jump between the parts of a long trip page; the one being read is filled in. */
export function SectionNav({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const read = () => {
      // the last section whose heading has passed the upper third of the screen
      let current: string | null = null;
      for (const { id } of items) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < window.innerHeight / 3) current = id;
      }
      setActive(current);
    };
    read();
    window.addEventListener("scroll", read, { passive: true });
    return () => window.removeEventListener("scroll", read);
  }, [items]);

  return (
    <nav aria-label="On this page" className="no-print sticky top-0 z-40 border-b border-line bg-cream">
      <ul className="mx-auto flex max-w-3xl gap-1 overflow-x-auto px-3 py-1.5 [scrollbar-width:none] sm:px-4">
        {items.map((s) => (
          <li key={s.id} className="shrink-0">
            <a
              href={`#${s.id}`}
              aria-current={active === s.id ? "location" : undefined}
              className={`inline-flex min-h-11 items-center rounded-full px-3 text-sm font-bold transition-colors duration-200 focus-visible:-outline-offset-2 ${active === s.id ? "bg-ink text-sun" : "text-ink hover:bg-paper"}`}
            >
              {s.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
