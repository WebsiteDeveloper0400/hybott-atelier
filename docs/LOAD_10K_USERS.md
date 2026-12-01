# 10,000 visitors at once — what breaks on HYBOTT SENSE Atelier

This site is **static**: pre-rendered HTML, one compressed JavaScript file (about 67 KB), CSS and WebP images, all served from Vercel's CDN. There is no server code and no database.

**Measured page weight:** first screen **326 KB** desktop / **290 KB** phone (12 requests); whole home page **394 KB** / **358 KB** (15 requests), before Vercel's compression of the code.

## As built
1. ✅ **The pages don't slow down or crash.** A CDN serves static files from locations near each visitor; 10,000 at once is ordinary traffic for it. No server, so nothing to overload.
2. ✅ **The interactive tools don't add load.** The finder, calculator, fit checker and Shop the room all run inside each visitor's browser, so 10,000 users cost nothing extra.
3. 🔴 **Every demo booking is lost.** If even 1–2% book, that's 100–200 people expecting a call, and none of them reach HYBOTT (bug #1).
4. 🔴 **Plan limits.** Vercel's free Hobby plan is for non-commercial use, so a brand site needs Pro. On Hobby, 100 GB a month ≈ **250,000 home-page visits** (about 0.4 MB each) before the site is paused. Product and tool pages add more.
5. 🟠 **Google Fonts is shared by all 10,000.** If it's slow in a region, every visitor there waits for headings, and if it's blocked the typography changes.
6. 🟠 **Sharing spikes look broken.** If the launch is shared widely on WhatsApp or social media, every share shows no image (bug #3), which hurts click-through at exactly the busiest moment.
7. 🟡 **Wrong domain in the sitemap** (bug #2) means Google may index the placeholder domain instead of yours, so search traffic doesn't build up where you want it.

## Once a real booking form is added
8. 🔴 **Spam.** A public form with no CAPTCHA, honeypot or rate limit gets bot submissions within days, potentially thousands.
9. 🟠 **Email and CRM limits.** Free email tiers cap daily sends; at 100–200 bookings in a spike, confirmations start failing silently.
10. 🟠 **Database connections.** Each cold serverless function opens its own connection; a burst can exhaust a free database's connection limit in seconds.
11. 🟡 **Double bookings.** No idempotency key: double-taps or retries on slow phones create duplicate bookings for the same slot, and two people can book the same showroom time unless slots are locked.

## How to watch it live
Vercel dashboard → **Analytics / Observability** for requests and bandwidth. For a real form API, load-test only your own endpoint (the k6 script from the first HYBOTT project, `loadtest/k6-10k.js`, can be pointed at it).
