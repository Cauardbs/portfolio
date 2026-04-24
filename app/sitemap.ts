import type { MetadataRoute } from "next";

import { locales } from "@/lib/i18n";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return locales.map((locale) => ({
    url: `${SITE_URL}/${locale}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: locale === "pt" ? 1 : 0.9,
    alternates: {
      languages: Object.fromEntries(
        locales.map((l) => [
          l === "pt" ? "pt-BR" : "en-US",
          `${SITE_URL}/${l}`,
        ])
      ),
    },
  }));
}
