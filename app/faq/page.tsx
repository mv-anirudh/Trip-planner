import type { Metadata } from "next";
import { InfoPage } from "@/components/info/InfoPage";
import { JsonLd } from "@/components/info/JsonLd";

export const metadata: Metadata = {
  title: "Questions people ask",
  description: "Are the trips tested, are the prices final, can you book for me, and more.",
  alternates: { canonical: "/faq" },
};

const FAQ = [
  { q: "Have you travelled these trips?", a: "No. Each plan is researched for season, road closures, train and bus timings and current prices. Treat it as a starting point and confirm before you go." },
  { q: "Is the price on a plan what I will pay?", a: "No. It is an estimate per person. Season, group size and how early you book all change it. Lines marked Rough estimate have weak sources." },
  { q: "Can you book the trip for me?", a: "Not from this site. You book trains, stays and permits yourself; each plan says what to book first." },
  { q: "How do I plan it with friends?", a: "Open the budget planner on a trip, set how many are going, switch off what you will skip and tap Send to the group. They see the same choices." },
  { q: "Can I save a plan?", a: "Most pages have a PDF to download. You can also send the link to yourself on WhatsApp." },
  { q: "Something is out of date. What should I do?", a: "Send a DM on Instagram and we will check it." },
  { q: "Does it cost anything?", a: "No. The plans are free to read and share." },
];

export default function Faq() {
  return (
    <InfoPage id="faq" en="FAQ" ml="ചോദ്യങ്ങൾ">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
      <div className="flex flex-col gap-3">
        {FAQ.map((f) => (
          <details key={f.q} className="group rounded-2xl bg-paper px-5 py-1">
            <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 py-2 text-lg leading-snug font-extrabold [&::-webkit-details-marker]:hidden">
              {f.q}
              <span className="text-2xl leading-none transition-transform duration-200 group-open:rotate-45" aria-hidden="true">+</span>
            </summary>
            <p className="pb-3 text-base leading-relaxed">{f.a}</p>
          </details>
        ))}
      </div>
    </InfoPage>
  );
}
