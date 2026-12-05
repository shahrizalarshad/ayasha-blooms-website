import { dict, type Lang } from "./dict";
import type { SiteProduct } from "./products";
import { INSTAGRAM_URL, SITE_URL, WHATSAPP_NUMBER } from "./site";

/** schema.org JSON-LD so Google understands the business (Florist) and the site. */
export function buildStructuredData(lang: Lang, products: SiteProduct[]) {
  const t = dict[lang].meta;
  const pageUrl = lang === "ms" ? `${SITE_URL}/ms` : SITE_URL;
  const businessId = `${SITE_URL}/#business`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Florist",
        "@id": businessId,
        name: "Ayasha Blooms",
        url: SITE_URL,
        description: t.description,
        logo: `${SITE_URL}/icons/icon-512.png`,
        image: `${SITE_URL}/brand/og-image.png`,
        telephone: `+${WHATSAPP_NUMBER}`,
        priceRange: "RM",
        currenciesAccepted: "MYR",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Bangi",
          addressRegion: "Selangor",
          addressCountry: "MY",
        },
        areaServed: ["Bangi", "Putrajaya", "Selangor"],
        sameAs: [INSTAGRAM_URL],
        ...(products.length > 0 && {
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: lang === "ms" ? "Jambangan bunga bata" : "Flower brick bouquets",
            itemListElement: products.map((p) => ({
              "@type": "Offer",
              url: `${SITE_URL}/catalog/${p.slug}`,
              price: p.price,
              priceCurrency: "MYR",
              itemOffered: {
                "@type": "Product",
                name: p.name,
                ...(p.summary && { description: p.summary }),
                ...(p.imageUrl && { image: p.imageUrl }),
              },
            })),
          },
        }),
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "Ayasha Blooms",
        inLanguage: ["en", "ms"],
        publisher: { "@id": businessId },
      },
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: t.title,
        description: t.description,
        inLanguage: lang,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": businessId },
      },
    ],
  };
}
