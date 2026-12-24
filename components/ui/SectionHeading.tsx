import { Ml } from "./Ml";

/** Section title: condensed poster English with the Malayalam on the line after it. */
export function SectionHeading({ id, en, ml, tone = "ink", as: Tag = "h2" }: { id: string; en: string; ml?: string; tone?: "ink" | "light"; as?: "h1" | "h2" }) {
  return (
    <Tag id={id} className={`mb-5 flex scroll-mt-20 flex-col gap-1 ${tone === "light" ? "text-paper" : "text-ink"}`}>
      <span className="font-poster text-[clamp(2.4rem,11vw,3.6rem)]">{en}</span>
      {ml && <Ml className={`text-lg font-bold ${tone === "light" ? "text-paper/85" : "text-green-deep"}`}>{ml}</Ml>}
    </Tag>
  );
}
