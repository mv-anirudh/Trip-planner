import type { Metadata } from "next";
import Link from "next/link";
import { InfoPage, InfoSection, infoLink, infoList } from "@/components/info/InfoPage";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "What information this site handles, why, who else receives it and what choices you have.",
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  return (
    <InfoPage id="privacy" en="Privacy policy" ml="സ്വകാര്യത" updated="December 2026">
      <p>
        This policy explains how information is handled when you use the {SITE.name} website or message us about it. The person who runs {SITE.name} (&quot;we&quot;,
        &quot;us&quot;) is responsible for that information. There are no accounts, sign-ups or forms, and no ads.
      </p>

      <InfoSection title="1. What is handled">
        <p><strong>Usage statistics.</strong> We use Umami, an analytics service, on the live site. It records:</p>
        <ul className={infoList}>
          <li>pages viewed and the page you came from;</li>
          <li>actions such as opening a trip, using a filter, tapping a map pin, sharing, downloading a PDF or opening a link, with details such as the trip, place or group size;</li>
          <li>browser, operating system, device type, screen size, language and approximate location (country, region and city).</li>
        </ul>
        <p>
          Location is worked out from your IP address, which Umami does not keep in these statistics. Umami sets no cookies, and we do not use the statistics to identify
          you or to follow you to other websites.
        </p>
        <p><strong>Technical logs.</strong> Our hosting provider, Vercel, receives your IP address, browser details and the address requested, to deliver pages and protect the site.</p>
        <p><strong>Messages.</strong> If you send us a DM, we receive your Instagram profile details, your message and anything you attach.</p>
        <p><strong>Tips.</strong> If you buy Kuttan a coffee, Buy Me a Coffee handles the payment. We never receive your card or bank details. We may receive your name, email address, message and the amount.</p>
      </InfoSection>

      <InfoSection title="2. What stays on your device">
        <ul className={infoList}>
          <li>Packing ticks are saved in your browser&apos;s local storage and are not sent to us. Clear your browser data to remove them.</li>
          <li>Budget choices are kept in the page address. Anyone you send the link to can see them.</li>
          <li>This site sets no advertising or tracking cookies.</li>
        </ul>
      </InfoSection>

      <InfoSection title="3. Why it is used">
        <p>
          To show the site and keep it secure, to learn which plans are useful and improve them, to answer you, to keep records of tips, and to meet legal duties or deal
          with disputes. Where the law requires consent, we rely on the consent you give when you choose to message or tip us, or we ask you for it. We do not sell or rent personal
          information, and do not use it for advertising.
        </p>
      </InfoSection>

      <InfoSection title="4. Who else receives it">
        <ul className={infoList}>
          <li>Umami (statistics) and Vercel (hosting), which work for us.</li>
          <li>OpenFreeMap, only when you open the live map. It receives your IP address and the map areas requested.</li>
          <li>Instagram, WhatsApp, Buy Me a Coffee, file and link services used for some PDFs, booking sites and sources, when you choose to use them. Their own policies apply.</li>
          <li>Courts, police or authorities, when the law requires it, or to protect rights and safety.</li>
          <li>A new operator, if the site is transferred, who must respect this policy.</li>
        </ul>
        <p>Some of these services process information outside India, where the law may differ.</p>
      </InfoSection>

      <InfoSection title="5. How long it is kept">
        <p>
          We keep messages and tip records only as long as needed to reply, keep accounts, deal with disputes or meet the law, then delete them where we can. Statistics and
          logs are kept according to the Umami and Vercel service settings.
        </p>
      </InfoSection>

      <InfoSection title="6. Security">
        <p>The site is served over an encrypted connection and collects as little as it can. No online service is completely secure, so we cannot promise absolute security.</p>
      </InfoSection>

      <InfoSection title="7. Your choices and rights">
        <p>
          Subject to the law that applies to you, you may ask what personal information we hold about you, ask us to correct or delete it, withdraw consent, nominate someone
          to act for you, and complain. Send a DM from the account concerned so we can confirm it is you. Visitor statistics are not tied to a name, so we usually cannot
          pick out your visit. A content blocker will stop them.
        </p>
      </InfoSection>

      <InfoSection title="8. Children">
        <p>
          The site is meant for adults planning trips. We do not knowingly collect personal information from anyone under 18. A parent or guardian who thinks a child has
          sent us information can ask us to delete it.
        </p>
      </InfoSection>

      <InfoSection title="9. Grievances">
        <p>
          Send privacy questions and complaints to{" "}
          <a href={SITE.instagram} rel="noopener" className={infoLink}>
            {SITE.handle}
          </a>{" "}
          on Instagram, marked &quot;Privacy&quot;. We aim to acknowledge them within 48 hours and resolve them within one month. If you are not satisfied, you may take the
          matter to the authority that the law provides, including the Data Protection Board of India once its complaint process applies.
        </p>
      </InfoSection>

      <InfoSection title="10. Law and changes">
        <p>
          This policy is written with India&apos;s Information Technology Act, 2000, its rules and the Digital Personal Data Protection Act, 2023 (as it comes into force)
          in mind. If our practices change, we will update this page and its date. See also the{" "}
          <Link href="/terms" className={infoLink}>
            terms of use
          </Link>
          .
        </p>
      </InfoSection>
    </InfoPage>
  );
}
