// UNIT — SEO metadata for every page (titles, descriptions, canonical, structured data)
import { describe, it, expect } from "vitest";
import { metaFor, prerenderRoutes, SITE_URL } from "./meta.js";
import { PRODUCTS } from "./catalog.js";

describe("metaFor", () => {
  it("home has a title, a 50–160 character description, canonical and Organization data", () => {
    const m = metaFor("/");
    expect(m.title).toMatch(/HYBOTT SENSE/);
    expect(m.description.length).toBeGreaterThanOrEqual(50);
    expect(m.description.length).toBeLessThanOrEqual(160);
    expect(m.canonical).toBe(SITE_URL + "/");
    expect(m.jsonLd["@type"]).toBe("Organization");
    expect(m.robots).toBe("index,follow");
  });
  it("each product page has a unique title and Product data with a price in INR", () => {
    const titles = new Set();
    PRODUCTS.forEach((p) => {
      const m = metaFor("/products/" + p.id);
      titles.add(m.title);
      expect(m.jsonLd["@type"]).toBe("Product");
      expect(m.jsonLd.offers).toMatchObject({ priceCurrency: "INR", price: String(p.price) });
      expect(m.description.length).toBeLessThanOrEqual(160);
    });
    expect(titles.size).toBe(PRODUCTS.length);
  });
  it("unknown pages are marked noindex", () => {
    expect(metaFor("/nope").robots).toBe("noindex,follow");
    expect(metaFor("/products/nope").robots).toBe("noindex,follow");
  });
  it("ignores query strings and trailing slashes", () => {
    expect(metaFor("/products/?category=kitchen").canonical).toBe(SITE_URL + "/products");
  });
});

describe("prerenderRoutes", () => {
  it("lists every static page plus every product", () => {
    const r = prerenderRoutes();
    expect(r).toEqual(expect.arrayContaining(["/", "/products", "/tools", "/demo", "/support"]));
    expect(r.filter((x) => x.startsWith("/products/"))).toHaveLength(PRODUCTS.length);
  });
});
