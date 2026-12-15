import { describe, expect, it } from "vitest";
import { dict, fill } from "./dict";
import { formatRM, holidayFrom, summarize, todayMY } from "./products";

function shape(v: unknown): unknown {
  if (Array.isArray(v)) return v.map(shape);
  if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, shape(x)]));
  return typeof v;
}

describe("dict", () => {
  it("EN and BM have identical keys and list lengths", () => {
    expect(shape(dict.ms)).toEqual(shape(dict.en));
  });
  it("fill replaces placeholders", () => {
    expect(fill("{n} days, {p}%", { n: 2, p: 50 })).toBe("2 days, 50%");
  });
});

describe("products helpers", () => {
  it("summarize keeps first paragraph", () => {
    expect(summarize("Roses and more.\r\n\r\nStyle: Wrapped")).toBe("Roses and more.");
    expect(summarize(null)).toBe("");
  });
  it("formatRM", () => {
    expect(formatRM(100)).toBe("RM100");
    expect(formatRM(99.5)).toBe("RM99.50");
  });
});

describe("structured data", () => {
  it("describes the business as a Florist with an offer per product", async () => {
    const { buildStructuredData } = await import("./structuredData");
    const data = buildStructuredData("ms", [
      { slug: "a", name: "Rose", price: 120, priceFrom: false, summary: "", imageUrl: null, category: null, categoryId: null },
    ]);
    const florist = data["@graph"][0] as Record<string, unknown> & { hasOfferCatalog: { itemListElement: unknown[] } };
    expect(florist["@type"]).toBe("Florist");
    expect(florist.hasOfferCatalog.itemListElement).toHaveLength(1);
    expect(data["@graph"][2]).toMatchObject({ url: "https://ayashablooms.com/ms", inLanguage: "ms" });
  });
});


describe("holidayFrom (Mod Cuti)", () => {
  const row = {
    holiday_mode: true,
    holiday_start: "2026-12-20",
    holiday_end: "2027-01-02",
    holiday_message_en: "Back soon",
    holiday_message_ms: null,
  };
  it("follows the start and reopen dates", () => {
    expect(holidayFrom(row, "2026-12-19", "en").active).toBe(false);
    expect(holidayFrom(row, "2026-12-20", "en")).toEqual({ active: true, reopen: "2027-01-02", message: "Back soon" });
    expect(holidayFrom(row, "2027-01-02", "en").active).toBe(false);
  });
  it("is off when the switch is off or columns are missing", () => {
    expect(holidayFrom({ ...row, holiday_mode: false }, "2026-12-25", "en").active).toBe(false);
    expect(holidayFrom(null, "2026-12-25", "en").active).toBe(false);
  });
  it("falls back to the other language message", () => {
    expect(holidayFrom(row, "2026-12-25", "ms").message).toBe("Back soon");
  });
  it("uses Malaysia time for today", () => {
    expect(todayMY(new Date("2026-12-14T16:30:00Z"))).toBe("2026-12-15");
  });
});
