import type { Metadata } from "next";
import { InfoPage, InfoSection, infoLink } from "@/components/info/InfoPage";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: "What this site collects when you use it, and what it doesn't.",
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  return (
    <InfoPage id="privacy" en="Privacy" ml="സ്വകാര്യത" updated="December 2026">
      <p>There are no accounts, no sign-up and no forms on this site. We don&apos;t ask for your name, phone number or email.</p>
      <InfoSection title="Visitor counts">
        <p>We use Umami to count page views and button taps, such as sharing a plan or opening a reel. It sets no cookies.</p>
      </InfoSection>
      <InfoSection title="What stays on your phone">
        <p>Packing ticks are saved in your browser. Your budget choices are kept in the page link, so anyone you send the link to sees the same choices.</p>
      </InfoSection>
      <InfoSection title="Other services">
        <p>
          Our hosting provider receives the usual technical request details, such as your IP address, to deliver pages. The live map loads from OpenFreeMap only after you
          open it. WhatsApp, Instagram, Buy Me a Coffee and source links take you to other sites, which have their own policies.
        </p>
      </InfoSection>
      <InfoSection title="Questions">
        <p>
          Send a DM to{" "}
          <a href={SITE.instagram} rel="noopener" className={infoLink}>
            {SITE.handle}
          </a>
          .
        </p>
      </InfoSection>
    </InfoPage>
  );
}
