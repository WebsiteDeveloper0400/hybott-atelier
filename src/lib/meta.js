// SEO metadata for every page. Used by the build (pre-rendered <head>) and by the browser on navigation.
import { PRODUCTS, getProduct } from "./catalog.js";

// Change this to your real domain after deploying (also in public/robots.txt is generated from it).
export const SITE_URL = "https://hybott-atelier.vercel.app";
const BRAND = "HYBOTT SENSE";

const clip = (s, n = 158) => (s.length <= n ? s : s.slice(0, n - 1).replace(/\s+\S*$/, "") + "…");

const STATIC = {
  "/": { title: `${BRAND} — Premium home appliances, quietly intelligent`, description: "Refrigerators, washing machines, air conditioners and kitchen appliances finished like furniture and tuned by sensors that learn your home." },
  "/products": { title: `All appliances | ${BRAND}`, description: "Browse the SENSE collection: refrigerators, washing machines, air conditioners, coffee, air and water care, and robot cleaning." },
  "/tools": { title: `Appliance finder, energy calculator & fit checker | ${BRAND}`, description: "Find the right appliance in three questions, estimate your yearly energy savings and check if a refrigerator fits your space." },
  "/demo": { title: `Book a private demo | ${BRAND}`, description: "See, hear and feel SENSE appliances in a showroom near you. Book a free private demo in Mumbai, Delhi, Bengaluru and more." },
  "/support": { title: `Support & FAQs | ${BRAND}`, description: "Installation, warranty, service and delivery answers for SENSE appliances, plus ways to reach our care team." }
};

const clean = (path) => {
  const p = String(path || "/").split(/[?#]/)[0].replace(/\/+$/, "");
  return p === "" ? "/" : p;
};

export function metaFor(path) {
  const p = clean(path);
  const canonical = SITE_URL + p;
  if (STATIC[p]) {
    const m = { ...STATIC[p], canonical, robots: "index,follow" };
    if (p === "/") m.jsonLd = { "@context": "https://schema.org", "@type": "Organization", name: BRAND, url: SITE_URL, logo: SITE_URL + "/favicon.svg" };
    return m;
  }
  const match = /^\/products\/([a-z0-9-]+)$/.exec(p);
  const prod = match && getProduct(match[1]);
  if (prod) {
    return {
      title: `${prod.name} — ${prod.tagline.replace(/\.$/, "")} | ${BRAND}`,
      description: clip(`${prod.name}: ${prod.tagline} ${prod.text}`),
      canonical, robots: "index,follow", image: SITE_URL + prod.finishes[0].image,
      jsonLd: {
        "@context": "https://schema.org", "@type": "Product", name: prod.name, description: prod.text,
        brand: { "@type": "Brand", name: BRAND }, image: SITE_URL + prod.finishes[0].image, sku: prod.id,
        offers: { "@type": "Offer", priceCurrency: "INR", price: String(prod.price), availability: "https://schema.org/InStock", url: canonical }
      }
    };
  }
  return { title: `Page not found | ${BRAND}`, description: "The page you were looking for has moved or never existed. Explore the SENSE collection instead.", canonical, robots: "noindex,follow" };
}

export const prerenderRoutes = () => [...Object.keys(STATIC), ...PRODUCTS.map((p) => `/products/${p.id}`)];
