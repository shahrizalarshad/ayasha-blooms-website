import type { MetadataRoute } from "next";
import { getProducts } from "@/lib/products";
import { SITE_URL } from "@/lib/site";

const languages = { en: `${SITE_URL}/`, ms: `${SITE_URL}/ms`, "x-default": `${SITE_URL}/` };

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lastModified = new Date();
  // Product pages live on the ops app but are served here at /catalog/<slug> (see middleware.ts).
  const products = await getProducts();
  return [
    { url: `${SITE_URL}/`, lastModified, changeFrequency: "weekly", priority: 1, alternates: { languages } },
    { url: `${SITE_URL}/ms`, lastModified, changeFrequency: "weekly", priority: 0.9, alternates: { languages } },
    { url: `${SITE_URL}/catalog`, lastModified, changeFrequency: "daily", priority: 0.9 },
    ...products.map((p) => ({
      url: `${SITE_URL}/catalog/${p.slug}`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.8,
      ...(p.imageUrl && { images: [p.imageUrl] }),
    })),
  ];
}
