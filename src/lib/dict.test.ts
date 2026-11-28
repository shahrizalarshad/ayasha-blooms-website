import { describe, expect, it } from "vitest";
import { dict, fill } from "./dict";
import { extractFacts, formatRM, spineWord, summarize } from "./products";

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
  it("extractFacts parses key-value spec lines", () => {
    expect(extractFacts("Intro.\r\n\r\nStyle: Wrapped bouquet\r\nWrap: Navy paper")).toEqual([
      { label: "Style", value: "Wrapped bouquet" },
      { label: "Wrap", value: "Navy paper" },
    ]);
    expect(extractFacts("Intro only")).toEqual([]);
  });
  it("spineWord produces concise vertical poster band labels", () => {
    expect(spineWord("Flower Bouquet")).toBe("FLOWER");
    expect(spineWord("Wild Flower Bouquet")).toBe("WILDFLOWER");
    expect(spineWord("Thumbelina Bouquet")).toBe("THUMBELINA");
    expect(spineWord("Petite Flower Box")).toBe("PETITE");
    expect(spineWord("Rose Bouquet")).toBe("ROSE");
  });
  it("formatRM", () => {
    expect(formatRM(100)).toBe("RM 100");
    expect(formatRM(99.5)).toBe("RM 99.50");
  });
});
