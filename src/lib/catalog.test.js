// UNIT — catalogue data, filtering, sorting, price format
import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { CATEGORIES, PRODUCTS, getProduct, filterProducts, sortProducts, inr } from "./catalog.js";

describe("catalogue data", () => {
  it("6 categories and every product belongs to one", () => {
    expect(CATEGORIES).toHaveLength(6);
    PRODUCTS.forEach((p) => expect(CATEGORIES.map((c) => c.slug)).toContain(p.category));
  });
  it("ids are unique and URL-safe", () => {
    expect(new Set(PRODUCTS.map((p) => p.id)).size).toBe(PRODUCTS.length);
    PRODUCTS.forEach((p) => expect(p.id).toMatch(/^[a-z0-9-]+$/));
  });
  it("every image file exists in /public", () => {
    const imgs = PRODUCTS.flatMap((p) => p.finishes.map((f) => f.image)).concat(CATEGORIES.map((c) => c.image));
    imgs.forEach((src) => expect(fs.existsSync(path.join("public", src)), src).toBe(true));
  });
  it("refrigerators have dimensions for the fit checker", () => {
    PRODUCTS.filter((p) => p.category === "refrigerators").forEach((p) => expect(p.dims).toMatchObject({ w: expect.any(Number), h: expect.any(Number), d: expect.any(Number) }));
  });
  it("getProduct returns null for unknown ids", () => {
    expect(getProduct("nope")).toBeNull();
  });
});

describe("filter, sort, format", () => {
  it("filters by category and search", () => {
    expect(filterProducts(PRODUCTS, { category: "refrigerators" }).every((p) => p.category === "refrigerators")).toBe(true);
    expect(filterProducts(PRODUCTS, { q: "BREW" }).map((p) => p.id)).toEqual(["chef-brew-x"]);
    expect(filterProducts(PRODUCTS, { category: "all" })).toHaveLength(PRODUCTS.length);
    expect(filterProducts(PRODUCTS, { category: "unknown" })).toHaveLength(PRODUCTS.length);
  });
  it("sorts by price both ways and by rating without mutating", () => {
    const copy = [...PRODUCTS];
    const asc = sortProducts(PRODUCTS, "price-asc").map((p) => p.price);
    expect(asc).toEqual([...asc].sort((a, b) => a - b));
    const desc = sortProducts(PRODUCTS, "price-desc").map((p) => p.price);
    expect(desc).toEqual([...desc].sort((a, b) => b - a));
    const r = sortProducts(PRODUCTS, "rating").map((p) => p.rating);
    expect(r).toEqual([...r].sort((a, b) => b - a));
    expect(PRODUCTS).toEqual(copy);
  });
  it("formats rupees Indian-style", () => {
    expect(inr(84990)).toBe("₹84,990");
    expect(inr(1234567)).toBe("₹12,34,567");
  });
});
