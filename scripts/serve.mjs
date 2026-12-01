// Local server that behaves like Vercel with cleanUrls: /products → dist/products/index.html, unknown → 404.html (status 404).
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
const root = path.resolve("dist");
const port = Number(process.env.PORT || 4176);
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".webp": "image/webp", ".xml": "application/xml", ".txt": "text/plain" };
http.createServer((req, res) => {
  const url = decodeURIComponent(req.url.split("?")[0]);
  const tries = [url, url + ".html", path.join(url, "index.html")].map((p) => path.join(root, p));
  const file = tries.find((f) => f.startsWith(root) && fs.existsSync(f) && fs.statSync(f).isFile());
  const out = file || path.join(root, "404.html");
  res.writeHead(file ? 200 : 404, { "Content-Type": types[path.extname(out)] || "application/octet-stream" });
  fs.createReadStream(out).pipe(res);
}).listen(port, () => console.log(`http://localhost:${port}`));
