import type { Metadata } from "next";
import Link from "next/link";
import { InfoPage, InfoSection, infoLink, infoList } from "@/components/info/InfoPage";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of use",
  description: "What the trip plans are, what to check before you travel, and how you can use them.",
  alternates: { canonical: "/terms" },
};

export default function Terms() {
  return (
    <InfoPage id="terms" en="Terms of use" ml="നിബന്ധനകൾ" updated="December 2026">
      <p>By using {SITE.name}, you agree to these terms.</p>

      <InfoSection title="What the plans are">
        <p>
          Sample plans, researched from public sources. We haven&apos;t travelled them ourselves unless a page says so. We are not a travel agent or a guide, and we don&apos;t
          run trips, treks or events.
        </p>
      </InfoSection>

      <InfoSection title="Check before you go">
        <p>
          Budgets are estimates, not quotes. Prices, timings, permits and road access can change without notice. Maps and distances are approximate, so don&apos;t navigate with
          them. Confirm the important details with the provider or an official source before you pay or set out.
        </p>
      </InfoSection>

      <InfoSection title="Your safety">
        <p>You travel at your own risk. Before you go:</p>
        <ul className={infoList}>
          <li>check the weather, and any road, police and forest department advice;</li>
          <li>carry the right ID, permits and licences;</li>
          <li>be honest about your health and fitness, and get insurance where it matters;</li>
          <li>follow local rules and what officials tell you.</li>
        </ul>
      </InfoSection>

      <InfoSection title="Bookings, links and tips">
        <p>
          We don&apos;t take bookings. Anything you book elsewhere is between you and that company, and a link from us is not a guarantee. Buying Kuttan a coffee is a voluntary
          tip. It doesn&apos;t buy a product or service.
        </p>
      </InfoSection>

      <InfoSection title="Using our work">
        <p>
          The plans are free to read, print and share for your own trips. Please don&apos;t sell them, republish them or present them as yours without asking us. The writing,
          drawings and Kuttan belong to {SITE.name}. Map data and fonts belong to their owners.
        </p>
      </InfoSection>

      <InfoSection title="Our responsibility">
        <p>
          We try to keep the plans right, but we can&apos;t promise that they are complete or up to date. As far as the law allows, we are not liable for loss, injury, delay or
          cost that comes from using them. Nothing here takes away rights the law gives you.
        </p>
        <p>Indian law applies, and the courts in Kerala handle disputes, unless consumer law lets you go elsewhere.</p>
      </InfoSection>

      <InfoSection title="Something wrong?">
        <p>
          Send a DM to{" "}
          <a href={SITE.instagram} rel="noopener" className={infoLink}>
            {SITE.handle}
          </a>{" "}
          with the page link and we&apos;ll look into it. We may update these terms, and the date above will show when. See also{" "}
          <Link href="/privacy" className={infoLink}>
            privacy
          </Link>
          .
        </p>
      </InfoSection>
    </InfoPage>
  );
}
