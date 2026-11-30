import type { Lang } from "@/lib/dict";
import { getProducts } from "@/lib/products";
import { buildStructuredData } from "@/lib/structuredData";

export async function StructuredData({ lang }: { lang: Lang }) {
  const data = buildStructuredData(lang, await getProducts());
  // Escape "<" so product text can never close the script tag.
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
