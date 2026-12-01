// Turns every route into real HTML (fast first paint + fully readable by Google), plus sitemap.xml and robots.txt.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const dist = path.resolve("dist");
const { render, metaFor, prerenderRoutes, SITE_URL } = await import(pathToFileURL(path.resolve("dist-ssr/entry-server.js")).href);
const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

function page(url) {
  const m = metaFor(url);
  let html = template
    .replace(/<title>.*?<\/title>/, `<title>${esc(m.title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*"/, `$1${esc(m.description)}"`)
    .replace(/(<meta name="robots" content=")[^"]*"/, `$1${m.robots}"`)
    .replace(/(<link rel="canonical" href=")[^"]*"/, `$1${m.canonical}"`)
    .replace(/(<meta property="og:title" content=")[^"]*"/, `$1${esc(m.title)}"`)
    .replace(/(<meta property="og:description" content=")[^"]*"/, `$1${esc(m.description)}"`);
  let head = "";
  if (url === "/") head += `<link rel="preload" as="image" href="/img/scene-kitchen.webp" imagesrcset="/img/scene-kitchen-600.webp 600w, /img/scene-kitchen.webp 1100w" imagesizes="(max-width: 1024px) 90vw, 500px" fetchpriority="high">`;
  if (m.image) head += `<meta property="og:image" content="${m.image}">`;
  if (m.jsonLd) head += `<script type="application/ld+json">${JSON.stringify(m.jsonLd).replace(/</g, "\\u003c")}</script>`;
  return html.replace("<!--app-head-->", head).replace("<!--app-html-->", render(url));
}

const routes = prerenderRoutes();
for (const url of routes) {
  const out = url === "/" ? path.join(dist, "index.html") : path.join(dist, url.slice(1), "index.html");
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, page(url));
}
fs.writeFileSync(path.join(dist, "404.html"), page("/404"));
fs.writeFileSync(path.join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.map((r) => `  <url><loc>${SITE_URL}${r === "/" ? "/" : r}</loc></url>`).join("\n")}\n</urlset>\n`);
fs.writeFileSync(path.join(dist, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${SITE_URL}/sitemap.xml\n`);
fs.rmSync(path.resolve("dist-ssr"), { recursive: true, force: true });
console.log(`Pre-rendered ${routes.length} pages + 404.html, sitemap.xml, robots.txt`);
