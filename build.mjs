// Bygger hele siden ud fra content/ og src/ til mappen site/, som er den, der lægges online.
//   node build.mjs            -> site/
//   node build.mjs --preview  -> preview/, hvor hvert link peger direkte på en fil
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join, posix } from "node:path";
import { site, pages, ui } from "./content/site.js";
import { chapters } from "./content/guide.js";
import { views, shell, rootPage } from "./src/templates.js";

const preview = process.argv.includes("--preview"), out = preview ? "preview" : "site";
const codes = site.languages.map((l) => l.code);

// Every page, including one for each guide chapter
const all = pages.flatMap((p) => p.key !== "guide" ? [p] : [p, ...chapters.map((c) => ({
  key: "chapter", chapter: c, guest: true, title: c.title,
  slug: Object.fromEntries(codes.map((l) => [l, `${p.slug[l] || p.slug.en}/${c.slug[l] || c.slug.en}`]))
}))]);
const folder = (p, lang) => posix.join(lang, p.slug[lang] ?? p.slug.en);
const version = createHash("sha256").update(readFileSync("src/app.js")).update(readFileSync("src/style.css")).digest("hex").slice(0, 8);

function make(page, lang) {
  const here = folder(page, lang);
  const t = (x) => x == null ? "" : esc(typeof x === "string" ? x : (x[lang] ?? x.en ?? x.da ?? ""));
  const asset = (f) => posix.relative(here, f);
  const to = (target, l = lang, hash = "") => {
    if (target === page && l === lang && hash) return hash;
    const rel = posix.relative(here, folder(target, l));
    return (rel ? rel + "/" : preview ? "" : "./") + (preview ? "index.html" : "") + hash;
  };
  const ctx = { page, lang, t, asset, to, site, pages, ui, all, version, anchors: {} };
  ctx.find = (key) => all.find((p) => p.key === key);
  // [text](url), where #id finds the page that holds it and a plain file name is one of ours
  ctx.href = (url) => url[0] === "#" ? to(anchors[url.slice(1)] ?? fail(`Ukendt link ${url}`), lang, url) : /^https?:/.test(url) ? url : asset(url);
  ctx.rich = (x) => t(x)
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, url) => `<a href="${ctx.href(url)}"${/^https?:/.test(url) ? ' target="_blank" rel="noopener"' : ""}>${label}</a>`)
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>").replace(/\*([^*]+)\*/g, "<em>$1</em>");
  return shell(ctx, views[page.key](ctx));
}
function esc(s) { return String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]); }
function fail(message) { throw new Error(message); }

// Which page each #anchor lives on
const anchors = { indkoeb: all.find((p) => p.key === "area"), besoeg: all.find((p) => p.key === "area"), kontakt: all.find((p) => p.key === "contact") };
for (const p of all) if (p.chapter) for (const x of p.chapter.topics) anchors[x.id] = p;

rmSync(out, { recursive: true, force: true });
cpSync("static", out, { recursive: true, filter: (f) => !f.endsWith(".DS_Store") });
for (const f of ["app.js", "style.css"]) cpSync("src/" + f, join(out, f));
const write = (f, text) => { mkdirSync(dirname(join(out, f)), { recursive: true }); writeFileSync(join(out, f), text); };
for (const lang of codes) for (const p of all) write(join(folder(p, lang), "index.html"), make(p, lang));
write("index.html", rootPage({ site, ui, pages, version, preview, esc }));
if (site.address && site.searchable) write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  all.filter((p) => !p.guest).flatMap((p) => codes.map((l) => `<url><loc>${site.address}/${folder(p, l)}/</loc></url>`)).join("\n") + "\n</urlset>\n");

// Stop if a phone number or the guest code has slipped into anything that goes online
if (existsSync("privat/kontakt.json")) {
  const { people, code } = JSON.parse(readFileSync("privat/kontakt.json", "utf8"));
  const secrets = [code, ...people.map((p) => p.phone.replace(/\D/g, "").slice(-8))].filter(Boolean);
  for (const dir of [out, "content", "src"]) for (const f of readdirSync(dir, { recursive: true }).filter((f) => /\.(html|js|json|css|xml)$/.test(f))) {
    const text = readFileSync(join(dir, f), "utf8"), digits = text.replace(/[\s.-]/g, "");
    for (const s of secrets) if (text.includes(s) || digits.includes(s.replace(/-/g, ""))) { rmSync(out, { recursive: true }); fail(`${dir}/${f} indeholder et telefonnummer eller gæstekoden`); }
  }
}
console.log(`${out}/: ${all.length * codes.length + 1} sider`);
