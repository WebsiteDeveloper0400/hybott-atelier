# Testing guide — HYBOTT SENSE Atelier

**60 tests · all passing · 100% line coverage** (Vitest + React Testing Library + jsdom).

```bash
npm test                  # all 60
npm run test:unit         # 40 unit tests (src/lib)
npm run test:integration  # 20 integration tests (src/test)
npm run test:watch        # re-runs on save: use this for TDD
npm run coverage          # report → coverage/index.html
```

## 1. Unit tests — each piece of logic on its own (40)
| File | What it proves |
|------|----------------|
| `energy.test.js` (6) | AC 8 h at ₹8 = 2,190 units / ₹17,520; washer counts washes per week; fridge runs 24 h; usage capped at the maximum; 0, negative or text → 0, never "NaN"; unknown appliance → 0 |
| `fit.test.js` (4) | Fits with airflow gaps (4 cm wide, 5 cm top, 5 cm back); an exact fit counts; reports **width, then height, then depth**; empty, zero, negative, text or over 400 cm → "invalid" |
| `finder.test.js` (12) | 3 questions; 9 answer combinations each give the right model; every pick is a real product with a reason; missing or bogus answers → flagship |
| `catalog.test.js` (8) | 6 categories; unique URL-safe ids; **every image file really exists**; fridges have dimensions; filter, search, both price sorts, rating sort, no mutation; ₹12,34,567 Indian grouping |
| `forms.test.js` (5) | Complete booking passes; every field flagged when empty; Indian mobile rules; date from tomorrow up to 60 days; name length |
| `meta.test.js` (5) | Home title, 50–160 char description, canonical, Organization data; every product has a unique title + Product data with INR price; unknown pages `noindex`; query strings ignored in canonicals; every route listed for pre-rendering |

## 2. Integration tests — the whole site, clicked like a visitor (20)
`src/test/site.integration.test.jsx` renders the real app (header, routes, footer) and checks:
- **Home:** hero + 6 arches; clicking an arch opens that filtered list (3 kitchen products)
- **Shop the room:** hotspot changes the card; switching to Kitchen shows 3 hotspots
- **Finder:** answers change the match; the match links to its product page
- **Energy:** sliders and appliance buttons update rupees and units
- **Fit:** 680 too wide → still too deep at 100 cm wide → fits once depth is 80 cm; empty → "Check sizes"
- **Products:** URL filter + sort; search with no results → empty state → "Show all"
- **Product page:** finish switcher changes the picture; only that fridge in its fit checker; "See it in a showroom" pre-fills the demo form
- **Demo form:** errors shown and marked for screen readers, then a valid booking confirms
- **Site-wide:** dark mode toggles and remembers; **phone menu closes after picking a page**; each page sets its title; unknown URLs → 404
- **Google pre-rendering:** every one of the 18 routes renders on the server with exactly one `<h1>`; 6 key pages **hydrate with zero mismatches** (what Google reads = what visitors get)

## 3. TDD — what actually happened
🔴 Red → 🟢 Green → 🔵 Refactor

| Step | Result |
|------|--------|
| 🔴 Wrote all 6 unit-test files **before** any logic (modules were empty) | **40 of 40 failed** |
| 🟢 Wrote `energy`, `fit`, `finder`, `catalog`, `forms`, `meta` | **40 of 40 passed** first run |
| 🔴 Integration: the fit test expected the 680 to fit a 100 × 185 × 75 cm space | Failed. The **code was right**: 71.6 cm + 5 cm gap = 76.6 cm > 75 cm. The test was corrected to check depth too. |
| 🔴 Integration: clicking "Kitchen & coffee" found two links (arch + footer) | Test made more precise |
| 🔵 Lighthouse flagged 2 accessibility issues (hotspot names, heading order) | Fixed, tests updated → **60 passed, accessibility 100** |

Lessons carried over from the first two HYBOTT sites: the test browser's `scrollTo()` returns a Promise like real Chrome (that difference once crashed site 1), and the phone menu closing after navigation now has its own test (it was a bug on site 2).

### Try it (5 minutes)
Feature: *"Add a dishwasher to the energy calculator."*
1. 🔴 In `energy.test.js` add `expect(yearlySavings("dishwasher", 7, 8).units).toBe(146)` (1.4 → 1.0 kWh × 7 a week × 52). Run `npm run test:watch`: it fails.
2. 🟢 In `energy.js` add `dishwasher: { label: "Dishwasher", unit: "Washes a week", max: 14, def: 7, oldKw: 1.4, newKw: 1.0, perYear: 52 }`. Green, and the button appears on the site.
3. 🔵 Tidy up; keep it green.

## 4. Block bad deploys
Vercel → Settings → Build Command: `npm test && npm run build`.
