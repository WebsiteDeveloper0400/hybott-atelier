# HYBOTT SENSE Atelier — "Break It" Report

Tested the production build in real Chrome (scripted with Playwright) at 1440 px, 820 px (tablet) and 390 px (phone), with JavaScript off, with storage blocked, in dark mode, and with Lighthouse.
**Reported, not fixed**, as requested. Severity: 🔴 Critical · 🟠 High · 🟡 Medium · ⚪ Low

## What held up
- No errors, no sideways scrolling, and no hydration mismatches on any page at any of the 3 sizes.
- **JavaScript switched off:** every page still shows its full content (pre-rendered), including the Shop-the-room card and FAQs.
- Unknown URLs return a real **404 status** (good for Google), not a "soft 404".
- Dark mode follows the device setting and doesn't flash; with storage blocked (private browsing) the toggle still works.
- 60 rapid room-tab switches: no errors, state stays correct.
- Hotspots stay inside the photo on a 390 px phone.
- Lighthouse: accessibility, best practices and SEO **100** on the pages tested; layout shift **0**.

## Bugs found

| # | Sev | What breaks | How to reproduce | Evidence |
|---|-----|-------------|------------------|----------|
| 1 | 🔴 | **Demo bookings go nowhere.** The form says "Request received · DMxxxxxx", but nothing is sent or stored. (The success message does say it's a demo site.) | Book a demo. | **Verified:** 0 network requests on submit. |
| 2 | 🔴 | **`SITE_URL` is hard-coded** to `hybott-atelier.vercel.app`. Deploy under any other name or domain and every canonical link, the sitemap and the structured data point Google at the wrong site. | Deploy as `my-hybott.vercel.app` and view source. | **Verified:** canonical = `https://hybott-atelier.vercel.app/...` |
| 3 | 🟠 | **Share previews have no picture.** `og:image` points to an SVG; WhatsApp, Facebook, LinkedIn and X don't show SVG previews. | Paste a product link into WhatsApp. | **Verified:** `og:image = …/fridge-double-steel.svg`. |
| 4 | 🟠 | **Category pages aren't separate pages for Google.** `/products?category=kitchen` is served as "All appliances" with 13 products; the filter only applies after JavaScript runs. All 6 category links from the home page look like one duplicate page. Slow phones also see "All appliances" for a moment first. | Open `/products?category=kitchen` with JavaScript off. | **Verified:** h1 "All appliances", 13 cards. |
| 5 | 🟡 | **Back button skips your filters.** Choosing Refrigerators, then Kitchen, then pressing Back leaves the products page entirely. | Home → Products → 2 filters → Back. | **Verified:** lands on `/`. |
| 6 | 🟡 | **Fit checker breaks on a comma decimal.** Typing `90,5` (common outside the US/UK) becomes `905` and every fridge shows "Check sizes" with no explanation. Typing millimetres by mistake (900) gives the same vague message. | Tools → Width → `90,5`. | **Verified:** field holds `905`. |
| 7 | 🟡 | **The demo date picker allows past dates.** The calendar has no minimum or maximum; the mistake is caught only after pressing Submit. | Open the date picker. | **Verified:** `min` and `max` empty. |
| 8 | 🟡 | **Only Indian mobile numbers are accepted.** A brand site for global visitors rejects `+44 7700 900123`. | Demo form with a UK number. | **Verified:** error shown. |
| 9 | 🟡 | **Product pictures are drawings, not photos.** Google Shopping and Merchant Center need real product photos, and a premium brand would normally show photography. | — | By design for the dummy site. |
| 10 | 🟡 | **The energy tariff slider stops at ₹12 per unit and moves in whole rupees.** Commercial and some state tariffs are higher, and ₹7.50 can't be entered. | Drag the tariff slider. | By design (min 4, max 12, step 1). |
| 11 | 🟡 | **Sample content looks real.** Ratings (4.7, 78% five-star), reviews and the showroom list are invented. The footer says so, but individual sections don't all say so. Never publish invented reviews on a live brand site. | — | By design for the presentation. |
| 12 | ⚪ | **Fonts load from Google Fonts** and are render-blocking. If blocked (some offices or countries), headings fall back to Georgia and the premium look is lost. | Block fonts.googleapis.com. | Verified in this sandbox. Lighthouse lists it as a render-blocking resource. |
| 13 | ⚪ | **Hotspot positions are fixed percentages.** If you change a room photo or its crop, the dots point at the wrong objects. | Swap `scene-kitchen.webp`. | By code. |
| 14 | ⚪ | **The energy calculator's numbers are assumptions** (old vs new kW figures in `energy.js`), not lab data. | — | Labelled "estimate only" on the page. |
