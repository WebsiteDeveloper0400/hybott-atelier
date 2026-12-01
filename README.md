# HYBOTT SENSE — Atelier (premium brand website, version 3)

A premium home-appliance brand site in **porcelain, forest green and champagne**: serif headlines (Fraunces), clean body text (Manrope), arch-shaped image frames, and light/dark mode.
Built to score well on Google: every page is **pre-rendered to real HTML**, with per-page titles, descriptions, canonical links, structured data, a sitemap and zero layout shift.

## Pages
| URL | What's there |
|-----|--------------|
| `/` | Hero in an arch frame · 6 category arches · **Shop the room** · the 3 smart tools · campaign stories (your banners) · our promise · owner ratings |
| `/products` | All 13 products, category filter, sort, search (`?category=refrigerators&sort=price-asc&q=...`) |
| `/products/:id` | Finish switcher, specs, **fit checker for that fridge**, **energy calculator preset for that appliance**, related products, "See it in a showroom" (pre-fills the demo form) |
| `/tools` | Appliance finder · energy savings calculator · "Will it fit?" |
| `/demo` | Private demo booking form with validation + showroom list |
| `/support` | FAQs (work without JavaScript) + contact |
| anything else | 404 page, served with a real **404 status** |

## New interactive features (all lightweight)
- **Shop the room:** numbered hotspots on a living-room and kitchen photo; tap one to see that appliance and its price.
- **Appliance finder:** 3 questions → one recommended model, with the reason.
- **Energy savings calculator:** pick an appliance, drag hours/washes and your electricity tariff → rupees and units saved a year.
- **Will it fit?:** enter your space in cm → each refrigerator shows Fits / Too wide / Too tall / Too deep (airflow gaps added).
- **Light/dark mode:** follows the phone/computer setting on first visit, remembers your choice, and never flashes the wrong colours.

Performance-safe: no animation libraries, no carousels, no third-party trackers. Everything is CSS + about 67 KB of compressed JavaScript; images are WebP, sized, and lazy-loaded below the first screen; "reduce motion" switches off all animation.

## Measured (Lighthouse 12, production build)
| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS |
|---|---|---|---|---|---|---|
| Home, phone | 92 | 100 | 100 | 100 | 2.9 s | 0 |
| Product, phone | 94 | 100 | 100 | 100 | 2.3 s | 0 |
| Home, desktop | 100 | 100 | 100 | 100 | 0.7 s | 0 |

Measured on a local server without compression or caching; Vercel adds both, so live scores are usually equal or better. Phone scores use Lighthouse's slow-4G simulation.

## Run it
Needs **Node.js 18+**.
```bash
npm install
npm run dev        # http://localhost:5173 (no pre-rendering in dev)
npm test           # 60 automated tests
npm run build      # build + pre-render every page → dist/
npm run serve      # preview dist/ like Vercel does → http://localhost:4176
```

## Deploy to Vercel
**Before the first deploy:** open `src/lib/meta.js` and set `SITE_URL` to your real address (for example `https://hybott-atelier.vercel.app` or your own domain). Canonical links, the sitemap and structured data all use it.

**Option A — GitHub (no software needed)**
1. github.com → **+** → **New repository** → `hybott-atelier` → tick **Add a README file** → **Create**.
2. **Add file → Upload files** → drag in **everything inside this folder** (80 files; GitHub allows 100 per upload). Don't upload `node_modules`, `dist` or `coverage` if you have them. → **Commit changes**.
3. vercel.com → **Continue with GitHub** → **Add New… → Project** → **Import** `hybott-atelier`.
4. Framework: **Vite**. Build Command: `npm run build` (or `npm test && npm run build` to block deploys when a test fails). Output Directory: `dist`. → **Deploy**.
5. Your link appears in about a minute. Every later commit redeploys automatically.

**Option B — terminal:** `npx vercel` (preview) then `npx vercel --prod` (live).

**After going live (for Google):** Google Search Console → add your domain → submit `https://YOUR-DOMAIN/sitemap.xml`.

`vercel.json` turns on clean URLs (`/products/sense-cool-680`, no `.html`) and long-term caching for images and code.

## Structure
```
src/lib/        catalog, energy, fit, finder, forms, meta (SEO) — each with unit tests
src/data/       home content: rooms + hotspots, stories, reviews
src/components/ Layout (header, phone menu, theme, footer, page titles), Features (the interactive tools)
src/pages/      Home, Products, ProductPage, Tools, Demo, Support, NotFound
src/entry-server.jsx + scripts/prerender.mjs   build-time HTML for every page
scripts/serve.mjs                              local Vercel-like server
src/test/       integration tests (incl. server-render → hydration checks)
docs/           TESTING_GUIDE, BUG_REPORT, LOAD_10K_USERS
```
**Change colours:** the variables at the top of `src/styles/site.css` (`--forest`, `--gold`, …), with the dark-mode set just below.
