import { TRANSLATIONS } from "./translations.js";

(function () {
  "use strict";

  var SUPPORTED = ["kk", "ru", "en"];
  var STORAGE_KEY = "portfolio-lang";
  var documentEl = document.documentElement;

  function detectLang() {
    var stored = null;
    try {
      stored = localStorage.getItem(STORAGE_KEY);
    } catch (e) { /* storage unavailable */ }
    if (stored && SUPPORTED.indexOf(stored) !== -1) return stored;
    var nav = (navigator.language || "en").slice(0, 2).toLowerCase();
    return SUPPORTED.indexOf(nav) !== -1 ? nav : "en";
  }

  function t(dict, path) {
    return path.split(".").reduce(function (node, key) {
      return node ? node[key] : undefined;
    }, dict);
  }

  function buildRansom(el, text) {
    el.textContent = "";
    for (var i = 0; i < text.length; i++) {
      var ch = text[i];
      if (ch === " ") {
        var gap = document.createElement("span");
        gap.className = "ransom__space";
        gap.setAttribute("aria-hidden", "true");
        el.appendChild(gap);
        continue;
      }
      var piece = document.createElement("span");
      piece.className = "ransom__letter ransom__v" + (i % 5) + " ransom__f" + (i % 3) + " ransom__r" + (i % 5);
      piece.textContent = ch;
      el.appendChild(piece);
    }
  }

  function apply(lang) {
    var dict = TRANSLATIONS[lang];
    if (!dict) return;

    documentEl.lang = lang;
    document.title = dict.title;

    var meta = document.querySelector('meta[name="description"]');
    if (meta && dict.description) meta.setAttribute("content", dict.description);

    var en = TRANSLATIONS.en;
    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var value = t(dict, el.getAttribute("data-i18n"));
      if (typeof value !== "string") value = t(en, el.getAttribute("data-i18n"));
      if (typeof value === "string") el.textContent = value;
    }

    var ariaNodes = document.querySelectorAll("[data-i18n-aria]");
    for (var a = 0; a < ariaNodes.length; a++) {
      var ariaEl = ariaNodes[a];
      var ariaValue = t(dict, ariaEl.getAttribute("data-i18n-aria"));
      if (typeof ariaValue === "string") ariaEl.setAttribute("aria-label", ariaValue);
    }

    var ransoms = document.querySelectorAll(".ransom");
    for (var r = 0; r < ransoms.length; r++) {
      var heading = ransoms[r];
      var key = heading.getAttribute("data-i18n");
      var raw = key ? t(dict, key) : heading.getAttribute("data-plain") || heading.textContent;
      if (typeof raw !== "string" || !raw) continue;
      buildRansom(heading, raw);
      heading.setAttribute("aria-label", raw);
    }

    var lists = document.querySelectorAll("[data-i18n-list]");
    for (var j = 0; j < lists.length; j++) {
      fillList(lists[j], t(dict, lists[j].getAttribute("data-i18n-list")), dict);
    }

    var buttons = document.querySelectorAll(".lang-switch button[data-lang]");
    for (var k = 0; k < buttons.length; k++) {
      buttons[k].setAttribute("aria-pressed", buttons[k].getAttribute("data-lang") === lang ? "true" : "false");
    }

    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) { /* storage unavailable */ }
  }

  function fillList(container, items, dict) {
    if (!container || !Array.isArray(items)) return;
    var template = container.querySelector("[data-i18n-template]");
    if (!template) return;
    template.setAttribute("hidden", "");
    var rendered = container.querySelectorAll(".card:not([data-i18n-template])");
    rendered.forEach(function (card) { card.remove(); });
    var safe = function (value) { return typeof value === "string" ? value : ""; };
    items.forEach(function (item, index) {
      try {
      var node = template.cloneNode(true);
      node.removeAttribute("data-i18n-template");
      node.removeAttribute("hidden");
      if (index % 3 === 1) node.classList.add("panel--tilt-l");
      if (index % 3 === 2) node.classList.add("panel--tilt-r");
      var name = node.querySelector(".card__name");
      var quote = node.querySelector(".card__quote");
      var link = node.querySelector(".card__link");
      var burst = node.querySelector(".burst-badge");
      if (name) name.textContent = safe(item.name);
      if (quote) quote.textContent = safe(item.quote);
      if (link && item.url) {
        link.href = item.url;
        link.textContent = safe(item.name);
        link.setAttribute("aria-label", safe(item.name));
      }
      if (burst && dict.bursts) {
        burst.textContent = safe(dict.bursts[index % dict.bursts.length]) || dict.bursts[0];
      }
      container.appendChild(node);
      } catch (cardError) { /* one bad card must not stop the rest */ }
    });
  }

  var langSwitch = document.querySelector(".lang-switch");
  if (langSwitch) {
    langSwitch.addEventListener("click", function (event) {
      var btn = event.target.closest("button[data-lang]");
      if (btn) apply(btn.getAttribute("data-lang"));
    });
  }

  // mobile menu
  var menuBtn = document.querySelector(".menu-btn");
  var nav = document.getElementById("site-nav");
  function closeMenu() {
    if (!menuBtn || !nav) return;
    menuBtn.setAttribute("aria-expanded", "false");
    nav.classList.remove("is-open");
  }
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      var open = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-expanded", open ? "false" : "true");
      nav.classList.toggle("is-open", !open);
    });
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) closeMenu();
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeMenu();
    });
  }

  // scroll reveal: one observer, transform/opacity only, off-screen panels
  // left alone after reveal
  var revealEls = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if ("IntersectionObserver" in window && !reduceMotion) {
    revealEls.forEach(function (el) { el.classList.add("reveal--pending"); });
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          entry.target.classList.remove("reveal--pending");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    revealEls.forEach(function (el) { observer.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  window.addEventListener("load", function () {
    setTimeout(function () {
      revealEls.forEach(function (el) {
        el.classList.add("is-visible");
        el.classList.remove("reveal--pending");
      });
    }, 2500);
  });

  apply(detectLang());
})();
