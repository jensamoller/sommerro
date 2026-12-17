// The HTML of each page. Texts live in content/, styling in src/style.css.
import { readFileSync } from "node:fs";
import { hero, doors, about } from "../content/home.js";
import { house, gallery } from "../content/house.js";
import { visit, shopping } from "../content/area.js";
import { guide, chapters } from "../content/guide.js";
import { contact, lock } from "../content/contact.js";

const ICON = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='7' fill='%2318211d'/%3E%3Cg fill='%23ee5f92'%3E%3Ccircle cx='16' cy='9.5' r='4.6'/%3E%3Ccircle cx='22.2' cy='14' r='4.6'/%3E%3Ccircle cx='19.8' cy='21.3' r='4.6'/%3E%3Ccircle cx='12.2' cy='21.3' r='4.6'/%3E%3Ccircle cx='9.8' cy='14' r='4.6'/%3E%3C/g%3E%3Ccircle cx='16' cy='16' r='3' fill='%23fff'/%3E%3C/svg%3E";
const each = (list, fn) => list.map(fn).join("\n");

/* ---------- Parts ---------- */

const img = (c, src, alt, o = {}) => `<img src="${c.asset(src)}" alt="${c.t(alt)}"${o.cls ? ` class="${o.cls}"` : ""}${o.first ? "" : ' loading="lazy"'}>`;
const para = (c, x) => `<p>${c.rich(x)}</p>`;
const bullets = (c, list) => `<ul>${each(list, (i) => `<li>${c.rich(i)}</li>`)}</ul>`;

function block(c, b) {
  if (b.h) return `<h3>${c.t(b.h)}</h3>`;
  if (b.p) return para(c, b.p);
  if (b.list) return bullets(c, b.list);
  if (b.note) return `<p class="note">${c.rich(b.note)}</p>`;
  if (b.image) return `<figure class="${b.shape || ""}">${img(c, b.image, b.alt)}${b.caption ? `<figcaption>${c.t(b.caption)}</figcaption>` : ""}</figure>`;
  throw new Error("Ukendt blok: " + JSON.stringify(b));
}

const photo = (c, x) => `<li${x.wide ? ' class="landscape"' : ""}><a href="${c.asset(`images/house/${x.photo}.jpg`)}" data-photo aria-label="${c.t(c.ui.photoOpen)}: ${c.t(x.text)}"><img src="${c.asset(`images/house/small/${x.photo}.jpg`)}" alt="" loading="lazy"></a><span>${c.t(x.text)}</span></li>`;
const arrow = (c, attr, label, sign) => `<button type="button" class="arrow" ${attr} aria-label="${c.t(label)}">${sign}</button>`;

const photoStrip = (c) => `<section class="gallery" id="${gallery.id}" aria-labelledby="gallery-title"><div class="wrap">
<div class="gallery-head"><h2 id="gallery-title">${c.t(gallery.title)}</h2><div>${arrow(c, 'data-step="-1"', c.ui.photoPrev, "←")}${arrow(c, 'data-step="1"', c.ui.photoNext, "→")}</div></div>
<div class="rooms">${each(gallery.groups, (r) => `<button type="button" data-room="${r.id}">${c.t(r.name)}</button>`)}</div></div>
<div class="strip" tabindex="0" role="group" aria-labelledby="gallery-title">
${each(gallery.groups, (r) => `<ul data-group="${r.id}" aria-label="${c.t(r.name)}">${each(r.photos, (x) => photo(c, x))}</ul>`)}
</div></section>`;

const viewer = (c) => `<dialog class="viewer"><img alt=""><p></p>${arrow(c, 'data-view="-1"', c.ui.photoPrev, "←")}${arrow(c, 'data-view="1"', c.ui.photoNext, "→")}${arrow(c, 'data-view="0"', c.ui.photoClose, "✕")}</dialog>`;

// The half-door: wallpaper above, white panelling below
const halfDoor = (title, panel, tag = "h1") => `<div class="door-top"><div class="wrap"><${tag}>${title}</${tag}></div></div><div class="door-panel">${panel}</div>`;

/* ---------- Pages ---------- */

export const views = {
  home: (c) => `<section class="hero"><div class="hero-in"><div class="hero-text"><h1>${c.t(hero.title)}</h1>${each(hero.text, (x) => para(c, x))}</div>${img(c, hero.image, hero.alt, { first: true })}</div></section>
<section>${halfDoor(c.t(doors.title), `<ul class="doors wrap">${each(doors.list, (d) => {
    const p = c.find(d.page);
    return `<li><a href="${c.to(p)}">${img(c, `images/house/small/${d.photo}.jpg`, "")}<b>${c.t(p.title)}</b><span>${c.t(d.text)}</span></a></li>`;
  })}</ul>`, "h2")}</section>
<section class="about wrap">${img(c, about.image, about.alt)}<div><h2>${c.t(about.title)}</h2>${each(about.text, (x) => para(c, x))}</div></section>`,

  house: (c) => `<section class="hero"><div class="hero-in"><div class="hero-text"><h1>${c.t(house.title)}</h1>${each(house.text, (x) => para(c, x))}</div>${img(c, house.image, house.alt, { first: true })}</div></section>
<section class="facts wrap"><h2>${c.t(house.factsTitle)}</h2>${bullets(c, house.facts)}</section>
${photoStrip(c)}${viewer(c)}`,

  area: (c) => `<section class="visit" id="${visit.id}">${img(c, visit.image, visit.alt, { first: true })}<div class="wrap"><h1>${c.t(visit.title)}</h1><ul class="places">
${each(visit.places, (x) => `<li><h2>${x.url ? `<a href="${x.url}" target="_blank" rel="noopener">${c.t(x.name)}</a>` : c.t(x.name)}</h2>${x.text ? para(c, x.text) : ""}</li>`)}
</ul><ul class="views">${each(visit.photos, (x) => photo(c, x))}</ul><p class="more">${c.rich(visit.more)}</p></div></section>
<section class="shopping" id="${shopping.id}"><div class="wrap"><h2>${c.t(shopping.title)}</h2><div class="shop-grid"><div><ul class="shops">
${each(shopping.shops, (x) => `<li><span class="km">${c.t(x.distance)}</span><div><a href="${x.url.replace(/&/g, "&amp;")}" target="_blank" rel="noopener">${c.t(x.name)}</a>${para(c, x.text)}</div></li>`)}
</ul>${img(c, shopping.image, shopping.alt, { cls: "shop-photo" })}</div><figure class="map">${img(c, shopping.map, shopping.mapAlt)}<figcaption>${c.t(shopping.mapCaption)}</figcaption></figure></div></div></section>${viewer(c)}`,

  guide: (c) => halfDoor(c.t(guide.title), `<div class="wrap"><h2 class="finder-title">${c.t(guide.finder)}</h2></div><ul class="finder wrap">
${each([...chapters.flatMap((x) => x.topics), shopping, visit, contact], (x) => `<li><a href="${c.href("#" + x.id)}"><b>${c.t(x.title)}</b><span>${c.t(x.hint)}</span></a></li>`)}
</ul>`),

  chapter: (c) => `${halfDoor(`<a class="back" href="${c.to(c.find("guide"))}">← ${c.t(c.ui.all)}</a>${c.t(c.page.title)}`, "")}
<div class="wrap topics">${each(c.page.chapter.topics, (x) => `<article class="topic" id="${x.id}"><h2>${c.t(x.title)}</h2><div class="body">${each(x.blocks, (b) => block(c, b))}</div></article>`)}</div>
<nav class="chapters wrap" aria-labelledby="more-title"><h2 id="more-title">${c.t(c.ui.more)}</h2><ul>${each(c.all.filter((p) => p.chapter && p !== c.page), (p) => `<li><a href="${c.to(p)}">${c.t(p.title)}</a></li>`)}</ul></nav>`,

  contact: (c) => `<section class="contact" id="${contact.id}" style="background-image:url(${c.asset(contact.image)})"><div class="wrap"><h1>${c.t(contact.title)}</h1>${para(c, contact.text)}
<a class="button" href="${contact.url}" target="_blank" rel="noopener">${c.t(contact.button)}</a>
${c.site.phoneNumbers ? `<div class="people" data-locked='${readFileSync("content/contact-locked.json", "utf8").trim()}' data-call="${c.t(c.ui.call)}" data-text="${c.t(c.ui.text)}" data-wrong="${c.t(lock.wrong)}">
<form class="lock"><h2>${c.t(lock.title)}</h2><p>${c.t(lock.text)}</p><label for="guest-code">${c.t(lock.label)}</label>
<div><input id="guest-code" name="code" autocomplete="off" autocapitalize="none" spellcheck="false" required><button>${c.t(lock.button)}</button></div>
<p class="wrong" role="alert"></p><p>${c.t(lock.other)}</p></form></div>
` : ""}${para(c, contact.feedback)}<p class="goodbye">${c.t(contact.goodbye)}</p></div></section>`
};

/* ---------- Around every page ---------- */

const head = ({ site, version, base, title, description, hidden, extra = "", esc = (x) => x }) => `<meta charset="utf-8">
<title>${title}</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
${hidden ? '<meta name="robots" content="noindex">\n' : ""}<meta name="description" content="${description}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:image" content="${site.address ? site.address + "/" : base}images/terrace.jpg">
<meta name="theme-color" content="#18211d">
<link rel="icon" href="${ICON}">
<link rel="preload" href="${base}fonts/young-serif.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${base}style.css?v=${version}">
${extra}`;

export function shell(c, body) {
  const { page, lang, t, site } = c, base = c.asset("") + "/";
  const menu = c.pages.filter((p) => p.menu);
  const current = (p) => p === page ? ' aria-current="page"' : p.key === "guide" && page.chapter ? ' aria-current="true"' : "";
  const links = each(menu, (p) => `<a href="${c.to(p)}"${current(p)}>${t(p.title)}</a>`);
  const alternates = site.address ? each(site.languages, (l) => `<link rel="alternate" hreflang="${l.code}" href="${site.address}/${[l.code, page.slug[l.code] ?? page.slug.en].filter(Boolean).join("/")}/">`) + "\n" : "";
  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
${head({ site, version: c.version, base, title: page.key === "home" ? site.name : `${t(page.title)} | ${site.name}`, description: t(c.ui.description), hidden: page.guest || !site.searchable, extra: alternates })}<script src="${base}app.js?v=${c.version}" defer></script>
</head>
<body>
<a class="skip" href="#main">${t(c.ui.skip)}</a>
<header class="bar"><div class="wrap"><a class="name" href="${c.to(c.find("home"))}">${site.name}</a>
<nav aria-label="${t(c.ui.menu)}">${links}</nav>
<div class="lang" role="group" aria-label="${t(c.ui.language)}">${each(site.languages, (l) => `<a href="${c.to(page, l.code)}" lang="${l.code}" hreflang="${l.code}" data-lang="${l.code}"${l.code === lang ? ' aria-current="true"' : ""}>${l.name}</a>`)}</div></div></header>
<main id="main">
${body}
</main>
<footer><div class="wrap"><a class="name" href="${c.to(c.find("home"))}">${site.name}</a><nav aria-label="${site.name}">${links}</nav></div></footer>
</body>
</html>
`;
}

// The front door: sends each guest to their own language. With a guest link (#kode=…) it opens the guide.
export function rootPage({ site, ui, pages, version, preview, esc }) {
  const end = preview ? "index.html" : "";
  const guides = Object.fromEntries(site.languages.map((l) => [l.code, `${l.code}/${pages.find((p) => p.key === "guide").slug[l.code] ?? "guide"}/${end}`]));
  return `<!DOCTYPE html>
<html lang="en">
<head>
${head({ site, version, base: "", title: site.name, description: esc(site.languages.map((l) => ui.description[l.code] ?? "").filter(Boolean).join(" ")), hidden: !site.searchable })}<meta name="claude:search" content="Website for the summer house SommerRo in Danish and English, with pages for the house, the area, a guest guide and contact. Visitors look through photos room by room and look up heating, hot water, wifi, TV, kitchen, waste sorting, shops and places to visit. Black boards, rose wallpaper and white panelling taken from the house. Also: holiday home website, house manual, welcome book.">
<script>
(function () {
  var codes = ${JSON.stringify(site.languages.map((l) => l.code))}, guides = ${JSON.stringify(guides)}, lang, code = /^#(?:kode|code)=(.+)/.exec(location.hash);
  try { lang = localStorage.getItem("sommerro-lang"); if (code) localStorage.setItem("sommerro-code", decodeURIComponent(code[1])); } catch (e) {}
  if (codes.indexOf(lang) < 0) lang = (navigator.languages || [navigator.language || ""]).map(function (l) { return l.slice(0, 2).toLowerCase(); }).filter(function (l) { return codes.indexOf(l) > -1; })[0] || "en";
  location.replace(code ? guides[lang] + location.hash : lang + "/${end}");
})();
</script>
</head>
<body class="root"><h1>${site.name}</h1><p>${site.languages.map((l) => `<a href="${l.code}/${end}" lang="${l.code}">${l.name}</a>`).join(" ")}</p></body>
</html>
`;
}
