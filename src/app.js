(function () {
  "use strict";
  var $ = function (s, el) { return (el || document).querySelector(s); }, $$ = function (s, el) { return [].slice.call((el || document).querySelectorAll(s)); };
  var lang = document.documentElement.lang;
  function keep(name, value) { try { localStorage.setItem("sommerro-" + name, value); } catch (e) {} }
  function kept(name) { try { return localStorage.getItem("sommerro-" + name) || ""; } catch (e) { return ""; } }

  /* Guest link: remember the code on this device and take it out of the address bar */
  var memory = "", fromLink = /^#(?:kode|code)=(.+)/.exec(location.hash);
  if (fromLink) {
    keep("code", memory = decodeURIComponent(fromLink[1]));
    history.replaceState(null, "", location.pathname + location.search);
  }

  /* Language: same page, same place, in the other language */
  var PLACE = "sommerro-place";
  function place() {
    var here = null;
    $$("main [id]").forEach(function (m) { if (m.getBoundingClientRect().top <= 120) here = m; });
    return { id: here && here.id, top: here ? here.getBoundingClientRect().top : 0, y: scrollY, along: $(".strip") ? $(".strip").scrollLeft : 0 };
  }
  $$("[data-lang]").forEach(function (a) {
    a.addEventListener("click", function () {
      keep("lang", a.dataset.lang);
      try { sessionStorage.setItem(PLACE, JSON.stringify(place())); } catch (e) {}
    });
  });
  var back = null;
  try {
    back = JSON.parse(sessionStorage.getItem(PLACE));
    sessionStorage.removeItem(PLACE);
    if (back) {
      if ($(".strip")) $(".strip").scrollTo({ left: back.along, behavior: "instant" });
      var same = back.id && document.getElementById(back.id);
      scrollTo({ top: same ? same.getBoundingClientRect().top + scrollY - back.top : back.y, behavior: "instant" });
    }
  } catch (e) {}

  // A link to a topic lands on it straight away
  var topic = !back && location.hash.length > 1 && document.getElementById(location.hash.slice(1));
  if (topic) topic.scrollIntoView({ behavior: "instant" });

  /* The photo strip: room buttons jump, arrows step, and the current room is marked */
  var strip = $(".strip");
  if (strip) {
    var mark = function () {
      var now = null, end = strip.scrollLeft + strip.clientWidth >= strip.scrollWidth - 4;
      $$("[data-group]", strip).forEach(function (g, i) { if (!i || end || g.offsetLeft <= strip.scrollLeft + strip.clientWidth / 3) now = g.dataset.group; });
      $$("[data-room]").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.room === now); });
      $('[data-step="-1"]').disabled = strip.scrollLeft < 4;
      $('[data-step="1"]').disabled = end;
    };
    $$("[data-step]").forEach(function (b) { b.onclick = function () { strip.scrollBy({ left: b.dataset.step * strip.clientWidth * 0.75 }); }; });
    $$("[data-room]").forEach(function (b) {
      b.onclick = function () { strip.scrollTo({ left: $('[data-group="' + b.dataset.room + '"]').offsetLeft - parseFloat(getComputedStyle(strip).paddingLeft) }); };
    });
    strip.addEventListener("scroll", mark, { passive: true });
    addEventListener("resize", mark);
    mark();
  }

  /* Large photos */
  var viewer = $(".viewer"), photos = $$("[data-photo]"), shown = 0, startX = null;
  function show(n) {
    var a = photos[shown = (n + photos.length) % photos.length];
    $("img", viewer).src = a.href;
    $("img", viewer).alt = $("p", viewer).textContent = a.nextElementSibling.textContent;
    if (!viewer.open) viewer.showModal();
  }
  if (viewer) {
    photos.forEach(function (a, n) { a.addEventListener("click", function (e) { if (e.metaKey || e.ctrlKey) return; e.preventDefault(); show(n); }); });
    $$("[data-view]", viewer).forEach(function (b) { b.onclick = function () { +b.dataset.view ? show(shown + +b.dataset.view) : viewer.close(); }; });
    viewer.addEventListener("click", function (e) { if (e.target === viewer) viewer.close(); });
    viewer.addEventListener("keydown", function (e) { if (e.key === "ArrowRight") show(shown + 1); if (e.key === "ArrowLeft") show(shown - 1); });
    viewer.addEventListener("touchstart", function (e) { startX = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
    viewer.addEventListener("touchend", function (e) {
      var moved = startX === null ? 0 : e.changedTouches[0].clientX - startX;
      if (Math.abs(moved) > 50) show(shown + (moved < 0 ? 1 : -1));
    });
  }

  /* Contact: the numbers are encrypted in the page and only open with the guest code */
  var box = $("[data-locked]");
  function unlock(code) {
    var L = JSON.parse(box.dataset.locked), enc = new TextEncoder();
    var bytes = function (s) { return Uint8Array.from(atob(s), function (c) { return c.charCodeAt(0); }); };
    return crypto.subtle.importKey("raw", enc.encode(code.toLowerCase().replace(/[^a-z0-9]/g, "")), "PBKDF2", false, ["deriveKey"]).then(function (base) {
      return crypto.subtle.deriveKey({ name: "PBKDF2", hash: "SHA-256", salt: bytes(L.salt), iterations: L.rounds }, base, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
    }).then(function (key) { return crypto.subtle.decrypt({ name: "AES-GCM", iv: bytes(L.iv) }, key, bytes(L.data)); })
      .then(function (data) { return JSON.parse(new TextDecoder().decode(data)); });
  }
  function el(tag, text, attrs) {
    var e = document.createElement(tag);
    e.textContent = text;
    for (var k in attrs || {}) e.setAttribute(k, attrs[k]);
    return e;
  }
  function people(list) {
    var ul = el("ul", "");
    list.forEach(function (p) {
      var n = p.phone.replace(/\s/g, ""), li = el("li", ""), actions = el("div", "", { class: "actions" });
      actions.append(el("a", box.dataset.call, { href: "tel:" + n, "aria-label": box.dataset.call + " " + p.name }), el("a", box.dataset.text, { href: "sms:" + n, "aria-label": box.dataset.text + " " + p.name }));
      li.append(el("b", p.name), el("span", p.phone, { class: "number" }), actions);
      ul.append(li);
    });
    box.replaceChildren(ul);
  }
  if (box) {
    var form = $("form", box), input = $("input", form), button = $("button", form), code = memory || kept("code");
    var open = function (value, typed) {
      button.disabled = true;
      $(".wrong", form).textContent = "";
      Promise.resolve().then(function () { return unlock(value); }).then(function (list) { keep("code", value); people(list); }, function () {
        button.disabled = false;
        $(".wrong", form).textContent = box.dataset.wrong;
        if (typed) input.focus();
      });
    };
    form.addEventListener("submit", function (e) { e.preventDefault(); open(input.value, true); });
    if (code) open(code);
  }
})();
