import { describe, expect, it } from "vitest";
import { dict, fill } from "./dict";
import { summarize, formatRM } from "./products";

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
