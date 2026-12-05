import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

const languages = { en: `${SITE_URL}/`, ms: `${SITE_URL}/ms`, "x-default": `${SITE_URL}/` };

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: `${SITE_URL}/`, lastModified, changeFrequency: "weekly", priority: 1, alternates: { languages } },
    { url: `${SITE_URL}/ms`, lastModified, changeFrequency: "weekly", priority: 0.9, alternates: { languages } },
    { url: `${SITE_URL}/catalog`, lastModified, changeFrequency: "daily", priority: 0.9 },
  ];
}
