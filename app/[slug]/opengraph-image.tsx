import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { publishedTrips, getTrip } from "@/lib/trips";
import { ridgePath, teaRows, snowRange } from "@/components/scenery/shapes";

export const alt = "Trip plan from Kuttante Koode";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return publishedTrips().map((t) => ({ slug: t.slug }));
}

// Link previews use the English title: the image renderer can't shape Malayalam letters correctly.
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const trip = getTrip(slug)!;
  const [font, logo] = await Promise.all([
    readFile(path.join(process.cwd(), "assets/fonts/NotoSans-Bold.ttf")),
    readFile(path.join(process.cwd(), "public/logo.png")),
  ]);
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;
  const light = trip.scene === "snow";
  const ink = light ? "#fffaee" : "#1d1b18";

  const layers =
    trip.scene === "snow"
      ? (() => {
          const far = snowRange({ y: 470, amp: 200, seed: 4, n: 5, cap: 0.5, bottom: 630 });
          const mid = snowRange({ y: 560, amp: 140, seed: 7, n: 6, cap: 0.42, bottom: 630 });
          return [
            { d: far.d, fill: "#5b6f93" }, ...far.caps.map((d) => ({ d, fill: "#eaf2ff" })),
            { d: mid.d, fill: "#41557b" }, ...mid.caps.map((d) => ({ d, fill: "#dbe8fa" })),
            { d: ridgePath({ y: 610, amp: 20, seed: 21, bottom: 630 }), fill: "#eef4fb" },
          ];
        })()
      : [
          { d: ridgePath({ y: 470, amp: 50, seed: 61, bumps: 3, bottom: 630 }), fill: "#c98879" },
          { d: ridgePath({ y: 520, amp: 50, seed: 12, bumps: 3, bottom: 630 }), fill: "#3f7c64" },
          ...teaRows({ y: 560, rows: 3, seed: 5, gap: 28 }).map((r) => ({ d: r.d, fill: r.dark ? "#17603f" : "#1e7a52" })),
        ];

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: `linear-gradient(180deg, ${trip.heroGradient[0]}, ${trip.heroGradient[1]})`, fontFamily: "Noto Sans" }}>
        <svg width="1200" height="630" viewBox="0 0 1200 630" style={{ position: "absolute", left: 0, top: 0 }}>
          <circle cx="930" cy={light ? 170 : 380} r={light ? 46 : 84} fill={light ? "#f3f6ff" : "#fff3b0"} />
          {layers.map((l, i) => (
            <path key={i} d={l.d} fill={l.fill} />
          ))}
        </svg>
        <div style={{ display: "flex", flexDirection: "column", padding: "56px 64px", color: ink, width: "100%" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ display: "flex", width: 76, height: 76, borderRadius: 999, background: "#f7eed6", alignItems: "center", justifyContent: "center" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={logoSrc} width={64} height={61} alt="" />
            </div>
            <span style={{ fontSize: 30 }}>Kuttante Koode</span>
          </div>
          <div style={{ display: "flex", fontSize: 84, lineHeight: 1, marginTop: 40, maxWidth: 900, textTransform: "uppercase", letterSpacing: -1 }}>{trip.title}</div>
          <div style={{ display: "flex", marginTop: 28 }}>
            <span style={{ fontSize: 34, background: "#1d1b18", color: "#ffd43b", padding: "8px 24px", borderRadius: 999, transform: "rotate(-2deg)" }}>{trip.tagline}</span>
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Noto Sans", data: font, weight: 700, style: "normal" }] },
  );
}
