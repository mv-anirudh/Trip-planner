import type { Metadata } from "next";
import Link from "next/link";
import { InfoPage, InfoSection, infoLink, infoList } from "@/components/info/InfoPage";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of use",
  description: "The terms for using the trip plans and guides on this site, including what to check before you travel.",
  alternates: { canonical: "/terms" },
};

export default function Terms() {
  return (
    <InfoPage id="terms" en="Terms of use" ml="നിബന്ധനകൾ" updated="December 2026">
      <p>
        These terms are an agreement between you and the person who runs {SITE.name} (&quot;we&quot;, &quot;us&quot;). They apply to this website, its trip plans, trek
        guides, event guides, maps, budget planner, checklists, PDFs and short links (together, the &quot;Content&quot;). By using the site you accept these terms. If you
        do not accept them, please do not use the site.
      </p>

      <InfoSection title="1. Who can use the site">
        <p>
          You must be 18 or older, or use the site with the permission and supervision of a parent or guardian who accepts these terms for you. If you plan a trip for
          others, share these terms and warnings with them.
        </p>
      </InfoSection>

      <InfoSection title="2. Information only, not advice or a service">
        <p>
          The Content is sample information researched from public sources for planning reference. We have not travelled the trips ourselves unless a page says so. We are
          not a travel agent, tour operator, guide, booking platform, insurer or transport provider, and we do not organise, lead or supervise any trip, trek or event.
          Nothing on the site is professional, legal, medical, financial or safety advice.
        </p>
      </InfoSection>

      <InfoSection title="3. Accuracy and changes">
        <ul className={infoList}>
          <li>Prices and budgets are estimates, usually per person. They are not quotes or offers. Lines marked as rough estimates have weaker sources.</li>
          <li>Timings, fares, schedules, permits, entry rules, road access, trek openings, event programmes and availability can change or be cancelled without notice.</li>
          <li>A &quot;checked&quot; date tells you when information was last reviewed. It does not promise that it is still correct.</li>
          <li>Maps, route lines, distances, heights and drawings are approximate and illustrative. Do not use them for navigation. Boundaries shown are not authoritative and imply no position on any territory.</li>
        </ul>
        <p>Confirm every important detail with the provider or an official source before you pay or set out.</p>
      </InfoSection>

      <InfoSection title="4. Your safety and responsibilities">
        <p>
          Travel, trekking, road journeys, boats, snow, high altitude, forests, water and crowded events carry real risks, including serious injury and death. You decide
          whether, when and how to go, and you take on those risks yourself. You are responsible for:
        </p>
        <ul className={infoList}>
          <li>judging your health, fitness and experience, and taking medical advice where needed;</li>
          <li>checking weather, road, police, forest department and government advisories;</li>
          <li>holding the right identity documents, passports, visas, permits, licences and tickets;</li>
          <li>arranging suitable insurance;</li>
          <li>following the law, local rules and customs, and instructions from officials and operators.</li>
        </ul>
      </InfoSection>

      <InfoSection title="5. Bookings, payments and other services">
        <p>
          We do not take bookings or sell tickets. A booking or purchase you make elsewhere is a contract between you and that provider, under its terms, including its
          cancellation and refund rules. We are not a party to it.
        </p>
        <p>
          Links, names and listings of other businesses, events and websites are for information. They are not an endorsement, partnership or guarantee, and we do not
          control what those services do. Names and trade marks belong to their owners.
        </p>
      </InfoSection>

      <InfoSection title="6. Tips">
        <p>
          The Content is free to read. At present there are no ads and no paid links. Buying Kuttan a coffee is a voluntary tip made through Buy Me a Coffee, under its
          terms. It does not buy any product, booking, service or extra access, and is not a charitable donation. Tips are not refundable, except where the law or Buy Me a
          Coffee&apos;s terms require it.
        </p>
      </InfoSection>

      <InfoSection title="7. Ownership and permitted use">
        <p>
          The writing, drawings, design, code, the Kuttan character and the {SITE.name} name and logo belong to us or are used with permission. Material from others, such
          as map data and fonts, stays under its own licence.
        </p>
        <p>
          You may read, print and save the Content for your own trips, and share the links and unaltered PDFs for free. Without our written permission you may not sell or
          republish the Content, present it as your own, copy it in bulk or by automated means (ordinary search engine indexing is fine), use our name or character in a
          way that suggests we endorse you, or interfere with the site&apos;s operation or security. All other rights are reserved.
        </p>
      </InfoSection>

      <InfoSection title="8. Corrections and complaints">
        <p>
          If something is wrong, out of date, or uses your work or name without permission, send a DM to{" "}
          <a href={SITE.instagram} rel="noopener" className={infoLink}>
            {SITE.handle}
          </a>{" "}
          with the page link, what the problem is, your interest in it and a way to reply. We aim to acknowledge complaints within 48 hours and resolve them within one
          month, and may correct or remove Content.
        </p>
        <p>Messages, ideas and corrections you send may be used to improve the site, free of charge. Do not send anything you have no right to share.</p>
      </InfoSection>

      <InfoSection title="9. No warranty">
        <p>
          The site and Content are provided &quot;as is&quot; and &quot;as available&quot;. As far as the law allows, we give no warranty, express or implied, that they are
          accurate, complete, current, suitable for your purpose, or that the site will be available, secure or free of errors.
        </p>
      </InfoSection>

      <InfoSection title="10. Limit of liability">
        <p>
          As far as the law allows, we are not liable for any indirect or consequential loss, or for any loss, cost, delay, cancellation, damage, illness, injury or death
          arising from your travel, your reliance on the Content, another provider&apos;s acts or failures, or the site being unavailable. Our total liability for all
          claims connected with the site is limited to ₹1,000.
        </p>
        <p>Nothing in these terms limits liability for fraud, or any other liability or consumer right that the law does not allow to be limited or excluded.</p>
      </InfoSection>

      <InfoSection title="11. Indemnity">
        <p>
          If you break these terms, break the law or misuse the Content, and someone makes a claim against us because of it, you agree to cover our reasonable losses and
          costs, as far as the law allows.
        </p>
      </InfoSection>

      <InfoSection title="12. Events beyond our control">
        <p>We are not responsible for failures caused by things outside our reasonable control, such as weather, natural disasters, strikes, government action, outages or attacks.</p>
      </InfoSection>

      <InfoSection title="13. Changes to the site or these terms">
        <p>
          We may change or remove any part of the site at any time. We may update these terms by posting the new version here with a new date. It applies from then on. If
          you keep using the site, you accept it.
        </p>
      </InfoSection>

      <InfoSection title="14. Law and disputes">
        <p>
          Please contact us first so we can try to settle a problem. These terms are governed by the laws of India, and the courts in Kerala, India have jurisdiction,
          except where consumer law gives you the right to go elsewhere.
        </p>
      </InfoSection>

      <InfoSection title="15. General">
        <p>
          These terms and the{" "}
          <Link href="/privacy" className={infoLink}>
            privacy policy
          </Link>{" "}
          are the whole agreement about the site. If any part cannot be enforced, the rest still applies. Not enforcing a term at once does not waive it. You may not transfer
          your rights under these terms. Sections that by their nature should continue after you stop using the site still apply.
        </p>
      </InfoSection>
    </InfoPage>
  );
}
