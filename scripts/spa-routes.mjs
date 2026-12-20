// After `vite build`: copy dist/index.html to every client-side route so
// GitHub Pages serves each URL with HTTP 200 (better for link previews & SEO).
// 404.html stays as the fallback for unknown paths.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";

const src = readFileSync("src/data/projects.ts", "utf8");
const slugs = [...src.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]);
const routes = ["experience", "projects", "skills", "about", ...slugs.map((s) => `projects/${s}`)];

for (const r of routes) {
  mkdirSync(`dist/${r}`, { recursive: true });
  copyFileSync("dist/index.html", `dist/${r}/index.html`);
}
copyFileSync("dist/index.html", "dist/404.html");
console.log(`spa-routes: wrote ${routes.length} route pages + 404.html`);
