/**
 * Products are read live from the ops system (Supabase project ayasha-bloom-ops)
 * with the public publishable key. RLS only exposes active products and shop
 * settings to anon, so nothing private can leak here. Prices and photos stay
 * managed in one place: the staff Products page of app.ayashablooms.com.
 */

export type ProductFact = { label: string; value: string };

export type SiteProduct = {
  slug: string;
  name: string;
  band: string;
  price: number;
  priceFrom: boolean;
  summary: string;
  facts: ProductFact[];
  imageUrl: string | null;
  category: string | null;
};

export type SiteSettings = { leadDays: number; depositPercent: number; acceptingOrders: boolean };

const DEFAULT_SETTINGS: SiteSettings = { leadDays: 2, depositPercent: 50, acceptingOrders: true };
const REVALIDATE_SECONDS = 600;

type ProductRow = {
  slug: string;
  name: string;
  price: number | string;
  price_from: boolean;
  description: string | null;
  image_path: string | null;
  product_categories: { name: string } | null;
};

function env() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  return url && key ? { url, key } : null;
}

/** First paragraph of a product description (the rest are "Style: …" spec lines). */
export function summarize(description: string | null): string {
  if (!description) return "";
  return description.replace(/\r\n/g, "\n").split(/\n\s*\n/)[0].trim();
}

/** Extracts "Key: Value" spec lines after the first paragraph of a product description. */
export function extractFacts(description: string | null): ProductFact[] {
  if (!description) return [];
  const parts = description.replace(/\r\n/g, "\n").split(/\n\s*\n/).slice(1);
  if (!parts.length) return [];
  const facts: ProductFact[] = [];
  for (const line of parts.join("\n").split("\n")) {
    const idx = line.indexOf(":");
    if (idx <= 0) continue;
    const label = line.slice(0, idx).trim();
    const value = line.slice(idx + 1).trim();
    if (label && value) facts.push({ label, value });
  }
  return facts;
}

/** Derives a concise vertical wine spine label (matching the botanical specimen poster lookbook). */
export function spineWord(name: string): string {
  const clean = name.trim();
  const lower = clean.toLowerCase();
  if (lower.includes("wild flower")) return "WILDFLOWER";
  if (lower.includes("thumbelina")) return "THUMBELINA";
  if (lower.includes("petite")) return "PETITE";
  const stripped = clean
    .replace(/\b(flower\s+box|bouquet|box)\b/gi, "")
    .trim();
  const word = (stripped || clean.split(/\s+/)[0] || "BLOOMS").replace(/\s+/g, "");
  return word.toUpperCase().slice(0, 12);
}

export function imageUrl(base: string, path: string | null): string | null {
  if (!path) return null;
  return `${base}/storage/v1/object/public/produk/${path.split("/").map(encodeURIComponent).join("/")}`;
}

async function rest<T>(path: string): Promise<T | null> {
  const cfg = env();
  if (!cfg) return null;
  try {
    const res = await fetch(`${cfg.url}/rest/v1/${path}`, {
      headers: { apikey: cfg.key, Authorization: `Bearer ${cfg.key}` },
      next: { revalidate: REVALIDATE_SECONDS },
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

export async function getProducts(): Promise<SiteProduct[]> {
  const cfg = env();
  const rows = await rest<ProductRow[]>(
    "products?select=slug,name,price,price_from,description,image_path,product_categories(name)&active=eq.true&order=sort.asc,name.asc",
  );
  if (!rows || !cfg) return [];
  return rows.map((r) => ({
    slug: r.slug,
    name: r.name,
    band: spineWord(r.name),
    price: Number(r.price),
    priceFrom: r.price_from,
    summary: summarize(r.description),
    facts: extractFacts(r.description),
    imageUrl: imageUrl(cfg.url, r.image_path),
    category: r.product_categories?.name ?? null,
  }));
}

export async function getSettings(): Promise<SiteSettings> {
  const rows = await rest<{ lead_days: number; deposit_percent: number; accepting_orders: boolean }[]>(
    "shop_settings?select=lead_days,deposit_percent,accepting_orders&id=eq.1",
  );
  const s = rows?.[0];
  if (!s) return DEFAULT_SETTINGS;
  return { leadDays: s.lead_days, depositPercent: s.deposit_percent, acceptingOrders: s.accepting_orders };
}

export function formatRM(n: number): string {
  return `RM ${n % 1 === 0 ? n.toFixed(0) : n.toFixed(2)}`;
}
