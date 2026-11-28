import type { Metadata, Viewport } from "next";
import { dict, type Lang } from "./dict";
import { SITE_URL } from "./site";

export const viewport: Viewport = { themeColor: "#f4e6dc", width: "device-width", initialScale: 1 };

export function buildMetadata(lang: Lang): Metadata {
  const t = dict[lang].meta;
  return {
    metadataBase: new URL(SITE_URL),
    title: t.title,
    description: t.description,
    alternates: { canonical: lang === "ms" ? "/ms" : "/", languages: { en: "/", ms: "/ms", "x-default": "/" } },
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "any" },
        { url: "/icons/favicon-32.png", sizes: "32x32", type: "image/png" },
      ],
      apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180" }],
    },
    openGraph: {
      type: "website",
      siteName: "Ayasha Blooms",
      locale: lang === "ms" ? "ms_MY" : "en_MY",
      title: t.title,
      description: t.description,
      url: lang === "ms" ? "/ms" : "/",
      images: [{ url: "/brand/og-image.png", width: 1200, height: 630, alt: "Ayasha Blooms" }],
    },
    twitter: { card: "summary_large_image", title: t.title, description: t.description, images: ["/brand/og-image.png"] },
  };
}
