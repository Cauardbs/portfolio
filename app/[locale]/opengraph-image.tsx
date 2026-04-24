import { ImageResponse } from "next/og";

import { getDictionary, hasLocale } from "./dictionaries";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Cauã Rodrigues — Front-End Developer";

export default async function OpengraphImage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const safeLocale = hasLocale(locale) ? locale : "pt";
  const dict = await getDictionary(safeLocale);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "80px",
          background:
            "radial-gradient(circle at 25% 20%, rgba(190,242,100,0.25), transparent 55%), #09090b",
          color: "#fafafa",
          fontFamily: "Inter, system-ui, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            fontSize: 20,
            color: "#a1a1aa",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
          }}
        >
          <span
            style={{
              width: 12,
              height: 12,
              borderRadius: 999,
              background: "#bef264",
              display: "inline-block",
            }}
          />
          cauã.dev
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              fontSize: 96,
              fontWeight: 600,
              lineHeight: 1,
              letterSpacing: "-0.04em",
            }}
          >
            {dict.hero.name}
          </div>
          <div
            style={{
              fontSize: 36,
              color: "#bef264",
              fontFamily: "JetBrains Mono, ui-monospace, monospace",
            }}
          >
            {"> "}
            {dict.hero.title}
          </div>
          <div
            style={{
              fontSize: 26,
              color: "#d4d4d8",
              maxWidth: 900,
              lineHeight: 1.4,
              marginTop: 12,
            }}
          >
            {dict.hero.pitch}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 20,
            color: "#a1a1aa",
          }}
        >
          <span>{dict.hero.location}</span>
          <span style={{ color: "#bef264" }}>{dict.hero.available}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
