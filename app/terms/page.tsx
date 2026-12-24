import type { Metadata } from "next";
import { InfoPage, InfoSection } from "@/components/info/InfoPage";

export const metadata: Metadata = {
  title: "Terms of use",
  description: "What the trip plans are, and what to check before you travel.",
  alternates: { canonical: "/terms" },
};

export default function Terms() {
  return (
    <InfoPage id="terms" en="Terms of use" ml="നിബന്ധനകൾ" updated="December 2026">
      <InfoSection title="What the plans are">
        <p>Sample itineraries, researched for planning reference. We haven&apos;t travelled them ourselves. They are free to read and share.</p>
      </InfoSection>
      <InfoSection title="Prices and timings">
        <p>Budgets are estimates per person. Prices, timings, permits and road access change with season and weather, so confirm them with the provider or an official source before you pay or set out.</p>
      </InfoSection>
      <InfoSection title="Bookings">
        <p>This site does not take bookings or payments. Anything you book with another company is between you and them.</p>
      </InfoSection>
      <InfoSection title="Your safety">
        <p>Travel at your own risk. Check weather, road and forest department advice, and get insurance where it matters.</p>
      </InfoSection>
    </InfoPage>
  );
}
