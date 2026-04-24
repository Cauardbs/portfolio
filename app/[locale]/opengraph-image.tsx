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
          padding: 80,
          backgroundImage:
            "radial-gradient(circle at 25% 20%, rgba(190,242,100,0.25), transparent 55%)",
          backgroundColor: "#09090b",
          color: "#fafafa",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            fontSize: 22,
            color: "#a1a1aa",
            letterSpacing: 4,
            textTransform: "uppercase",
          }}
        >
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: 999,
              backgroundColor: "#bef264",
              display: "flex",
            }}
          />
          <div style={{ display: "flex" }}>cauã.dev</div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 24,
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 112,
              fontWeight: 600,
              lineHeight: 1,
              letterSpacing: -4,
            }}
          >
            {dict.hero.name}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 36,
              color: "#bef264",
            }}
          >
            {"> "}
            {dict.hero.title}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 26,
              color: "#d4d4d8",
              maxWidth: 960,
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
            fontSize: 22,
            color: "#a1a1aa",
          }}
        >
          <div style={{ display: "flex" }}>{dict.hero.location}</div>
          <div style={{ display: "flex", color: "#bef264" }}>
            {dict.hero.available}
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
