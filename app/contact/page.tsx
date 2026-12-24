import type { Metadata } from "next";
import { Kuttan } from "@/components/brand/Kuttan";
import { InfoPage } from "@/components/info/InfoPage";
import { Icon } from "@/components/ui/Icon";
import { SITE } from "@/lib/site";
import { ev } from "@/lib/track";

export const metadata: Metadata = {
  title: "Contact",
  description: "How to reach Kuttante Koode.",
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  return (
    <InfoPage id="contact" en="Contact" ml="ബന്ധപ്പെടാം">
      <div className="flex items-end gap-4">
        <Kuttan pose="idle" className="h-28 w-auto shrink-0" />
        <p>Found something out of date, or want a plan for a place? Send a DM on Instagram.</p>
      </div>
      <p>
        <a href={SITE.instagram} rel="noopener" {...ev("Contact", { via: "instagram" })} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-6 font-bold text-sun transition-transform active:scale-[0.97]">
          <Icon name="instagram" /> Message {SITE.handle}
        </a>
      </p>
    </InfoPage>
  );
}
