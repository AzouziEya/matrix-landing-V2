#!/usr/bin/env node
// Construit preview/matrix-refonte-v9.html : la page V9 complète dans un seul fichier HTML
// (CSS, JS, images, polices et posters intégrés). Les seuls liens externes restants sont
// le formulaire iClosed (iframe + lien de secours) et les pages légales du site.
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const SITE = "https://matrix-incubateur.be";
const OUT = path.join(root, "preview", "matrix-refonte-v9.html");
const read = (p) => fs.readFileSync(path.join(root, p));

const mime = {
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
};
const cache = new Map();
function dataUri(rel) {
  if (cache.has(rel)) return cache.get(rel);
  const abs = path.join(root, rel);
  const uri = `data:${mime[path.extname(rel)] || "application/octet-stream"};base64,${fs.readFileSync(abs).toString("base64")}`;
  cache.set(rel, uri);
  return uri;
}

// --- Polices : récupère les woff2 Google Fonts (Sora + Inter) et les intègre en data URI ---
let fontCss = "";
try {
  const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36";
  const url = "https://fonts.googleapis.com/css2?family=Sora:wght@500;600;700&family=Inter:wght@400;500;600&display=swap";
  const css = await (await fetch(url, { headers: { "User-Agent": UA } })).text();
  const blocks = css.match(/@font-face\s*\{[^}]+\}/g) || [];
  const seen = new Map();
  for (const b of blocks) {
    if (!/U\+0000-00FF|unicode-range:\s*U\+0000/.test(b)) continue; // sous-ensemble latin de base
    const m = b.match(/url\((https:[^)]+\.woff2)\)/);
    if (!m) continue;
    if (!seen.has(m[1])) {
      const buf = Buffer.from(await (await fetch(m[1])).arrayBuffer());
      seen.set(m[1], `data:font/woff2;base64,${buf.toString("base64")}`);
    }
    fontCss += b.replace(/url\([^)]+\)\s*format\(['"]?woff2['"]?\)/, `url(${seen.get(m[1])}) format('woff2')`) + "\n";
  }
  if (!fontCss) throw new Error("aucune police trouvée");
  console.log(`polices intégrées : ${seen.size} fichiers woff2, ${blocks.length} déclarations`);
} catch (e) {
  console.warn("Polices non intégrées (repli sur les polices système) :", e.message);
  fontCss = "";
}

// --- CSS : v9.css + posters en data URI ---
let css = read("assets/css/v9.css").toString("utf8");
css = css.replace(/url\((["']?)\/assets\/([^"')]+)\1\)/g, (_, q, rel) => `url("${dataUri("assets/" + rel)}")`);

// --- JS : v9-hero.js puis v9.js ---
const heroJs = read("assets/js/v9-hero.js").toString("utf8");
const mainJs = read("assets/js/v9.js").toString("utf8");

// --- HTML ---
let html = read("index.html").toString("utf8");

// retire les liens Google Fonts (les polices sont intégrées) et les preload inutiles
html = html.replace(/[ \t]*<link[^>]*fonts\.(googleapis|gstatic)\.com[^>]*>\n?/g, "");
html = html.replace(/[ \t]*<link rel="preconnect" href="https:\/\/fonts\.[^>]*>\n?/g, "");
html = html.replace(/[ \t]*<noscript><link[^>]*fonts\.googleapis[^>]*><\/noscript>\n?/g, "");
html = html.replace(/[ \t]*<link rel="preload" as="image" href="\/assets\/img\/matrix-logo\.webp"[^>]*>\n?/g, "");

// CSS inline (avec les @font-face en tête)
html = html.replace(
  /<link rel="stylesheet" href="\/assets\/css\/v9\.css\?v=1">/,
  `<style>\n${fontCss}\n${css}\n</style>`
);

// images et icônes en data URI
html = html.replace(/(src|href)="\/assets\/(img\/[^"]+)"/g, (_, attr, rel) => `${attr}="${dataUri("assets/" + rel)}"`);

// liens légaux vers le site en ligne
html = html.replace(/href="\/legal\/([^"]+)"/g, `href="${SITE}/legal/$1"`);

// scripts inline
html = html.replace(/[ \t]*<script src="\/assets\/js\/v9-hero\.js\?v=1" defer><\/script>\n?[ \t]*<script src="\/assets\/js\/v9\.js\?v=1" defer><\/script>/,
  `<script>\n${heroJs}\n</script>\n<script>\n${mainJs}\n</script>`);

fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, html);
const left = html.match(/(?:src|href)="\/[^"]+"/g) || [];
console.log(`preview écrite : ${path.relative(root, OUT)} (${(html.length / 1024 / 1024).toFixed(2)} Mo), liens racine restants : ${left.length ? left.join(", ") : "aucun"}`);
