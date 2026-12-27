import type { Metadata } from "next";
import Link from "next/link";
import { InfoPage, InfoSection, infoLink, infoList } from "@/components/info/InfoPage";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: "What this site collects when you use it, why, and how to ask us about it.",
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  return (
    <InfoPage id="privacy" en="Privacy" ml="സ്വകാര്യത" updated="December 2026">
      <p>
        {SITE.name} has no accounts, no forms, no ads and no tracking cookies. We don&apos;t sell anyone&apos;s information.
      </p>

      <InfoSection title="What we collect">
        <ul className={infoList}>
          <li>
            <strong>Visitor counts.</strong> Umami counts page views and taps, such as opening a trip or sharing a plan, with your device type, browser, language, rough
            location and the page or link you came from. We use this to see which plans help. It doesn&apos;t tell us who you are.
          </li>
          <li>
            <strong>Messages.</strong> If you send us a DM, we see your Instagram profile and what you wrote. We use it to reply.
          </li>
          <li>
            <strong>Tips.</strong> If you buy Kuttan a coffee, Buy Me a Coffee takes the payment. We may see your name, email, message and the amount, never your card details.
          </li>
        </ul>
        <p>We keep messages and tip records only as long as we need them to reply or keep accounts.</p>
      </InfoSection>

      <InfoSection title="What stays on your phone">
        <p>Packing ticks are saved in your browser and never sent to us. Budget choices are kept in the page link, so anyone you send the link to sees them.</p>
      </InfoSection>

      <InfoSection title="Other services">
        <p>
          Vercel hosts the site and receives your IP address to deliver pages. So does Umami, to count visits, and OpenFreeMap, but only when you open the live map. Some of
          these services work outside India. Links to Instagram, WhatsApp, booking sites and others follow their own privacy rules.
        </p>
      </InfoSection>

      <InfoSection title="Your choices">
        <p>
          You can ask what we hold about you, ask us to correct or delete it, or make a complaint. Send a DM to{" "}
          <a href={SITE.instagram} rel="noopener" className={infoLink}>
            {SITE.handle}
          </a>
          . We aim to sort it out within a month. If we don&apos;t, you can go to the Data Protection Board of India once it takes complaints.
        </p>
        <p>If you are under 18, please ask a parent before you message or tip us.</p>
      </InfoSection>

      <p>
        If this changes, we&apos;ll update this page and its date. See also the{" "}
        <Link href="/terms" className={infoLink}>
          terms of use
        </Link>
        .
      </p>
    </InfoPage>
  );
}
