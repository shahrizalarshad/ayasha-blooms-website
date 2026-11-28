import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, alternates: { languages: { ms: `${SITE_URL}/ms` } } },
    { url: `${SITE_URL}/ms`, alternates: { languages: { en: `${SITE_URL}/` } } },
  ];
}
