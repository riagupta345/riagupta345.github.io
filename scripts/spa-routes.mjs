// After `vite build`: copy dist/index.html to every client-side route so
// GitHub Pages serves each URL with HTTP 200 (better for link previews & SEO).
// 404.html stays as the fallback for unknown paths.
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

const src = readFileSync("src/data/projects.ts", "utf8");
const slugs = [...src.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]);
const routes = ["experience", "projects", "skills", "about", ...slugs.map((s) => `projects/${s}`)];

for (const r of routes) {
  mkdirSync(`dist/${r}`, { recursive: true });
  copyFileSync("dist/index.html", `dist/${r}/index.html`);
}
copyFileSync("dist/index.html", "dist/404.html");
// Sitemap + robots.txt for search engines (generated so new projects are included automatically).
const SITE = "https://riagupta345.github.io";
const urls = ["", ...routes.map((r) => `${r}/`)];
writeFileSync(
  "dist/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    urls.map((u) => `  <url><loc>${SITE}/${u}</loc></url>`).join("\n") +
    `\n</urlset>\n`
);
// Plain-text sitemap too (one URL per line), which Google also accepts.
writeFileSync("dist/sitemap.txt", urls.map((u) => `${SITE}/${u}`).join("\n") + "\n");
writeFileSync("dist/robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\nSitemap: ${SITE}/sitemap.txt\n`);
console.log(`spa-routes: wrote ${routes.length} route pages + 404.html`);
