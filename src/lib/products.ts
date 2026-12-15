/**
 * Products are read live from the ops system (Supabase project ayasha-bloom-ops)
 * with the public publishable key. RLS only exposes active products and shop
 * settings to anon, so nothing private can leak here. Prices and photos stay
 * managed in one place: the staff Products page of app.ayashablooms.com.
 */

export type SiteProduct = {
  slug: string;
  name: string;
  price: number;
  priceFrom: boolean;
  summary: string;
  imageUrl: string | null;
  category: string | null;
  categoryId: string | null;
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
  product_categories: { id: string; name: string } | null;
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
    "products?select=slug,name,price,price_from,description,image_path,product_categories(id,name)&active=eq.true&order=sort.asc,name.asc",
  );
  if (!rows || !cfg) return [];
  return rows.map((r) => ({
    slug: r.slug,
    name: r.name,
    price: Number(r.price),
    priceFrom: r.price_from,
    summary: summarize(r.description),
    imageUrl: imageUrl(cfg.url, r.image_path),
    category: r.product_categories?.name ?? null,
    categoryId: r.product_categories?.id ?? null,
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
  return `RM${n % 1 === 0 ? n.toFixed(0) : n.toFixed(2)}`;
}

export type SiteHoliday = { active: boolean; reopen: string | null; message: string | null };

/** Today's date in Malaysia (YYYY-MM-DD). */
export function todayMY(now: Date = new Date()): string {
  return new Date(now.getTime() + 8 * 3600 * 1000).toISOString().slice(0, 10);
}

type HolidayRow = {
  holiday_mode: boolean;
  holiday_start: string | null;
  holiday_end: string | null;
  holiday_message_en: string | null;
  holiday_message_ms: string | null;
};

/**
 * Mod Cuti, set by staff in the ops app (Settings). Same rule as the ops catalogue:
 * active when on and today is on/after holiday_start and before holiday_end (reopen day).
 */
export function holidayFrom(row: HolidayRow | null | undefined, today: string, lang: "en" | "ms"): SiteHoliday {
  if (!row || !row.holiday_mode) return { active: false, reopen: null, message: null };
  const reopen = row.holiday_end || null;
  const active = (!row.holiday_start || today >= row.holiday_start) && (!reopen || today < reopen);
  const raw = lang === "ms" ? row.holiday_message_ms || row.holiday_message_en : row.holiday_message_en || row.holiday_message_ms;
  return { active, reopen, message: raw?.trim() || null };
}

/** Separate request so the site keeps working before the holiday columns exist. */
export async function getHoliday(lang: "en" | "ms"): Promise<SiteHoliday> {
  const rows = await rest<HolidayRow[]>(
    "shop_settings?select=holiday_mode,holiday_start,holiday_end,holiday_message_en,holiday_message_ms&id=eq.1",
  );
  return holidayFrom(rows?.[0], todayMY(), lang);
}
