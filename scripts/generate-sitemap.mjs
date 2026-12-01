// Generates public/sitemap.xml from the static pages and src/json/data.json.
// Runs automatically before `npm run build` (see "prebuild" in package.json).
import { readFileSync, writeFileSync } from "node:fs";

const SITE_URL = "https://asf-luthier.com";
const models = JSON.parse(readFileSync(new URL("../src/json/data.json", import.meta.url), "utf8"));
const today = new Date().toISOString().slice(0, 10);

const pages = [
  { path: "/", priority: "1.0" },
  { path: "/instruments", priority: "0.9" },
  { path: "/about", priority: "0.8" },
  { path: "/contact", priority: "0.7" },
  ...models.map((m) => ({ path: `/models/${m.id}`, priority: "0.8" })),
];

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .map(
    (p) => `  <url>
    <loc>${SITE_URL}${p.path}</loc>
    <lastmod>${today}</lastmod>
    <priority>${p.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`;

writeFileSync(new URL("../public/sitemap.xml", import.meta.url), xml);
console.log(`sitemap.xml: ${pages.length} URLs`);
