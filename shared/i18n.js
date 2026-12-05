(function () {
  var STORAGE_KEY = "justtech_lang";
  var SUPPORTED = { zh: true, en: true };

  function normalize(raw) {
    if (!raw) return null;
    var s = String(raw).toLowerCase();
    if (s.indexOf("zh") === 0) return "zh";
    if (s.indexOf("en") === 0) return "en";
    return SUPPORTED[s] ? s : null;
  }

  function detectInitialLang() {
    try {
      var params = new URLSearchParams(window.location.search);
      var fromQuery = normalize(params.get("lang"));
      if (fromQuery) return fromQuery;
    } catch (_) {}

    try {
      var saved = normalize(window.localStorage.getItem(STORAGE_KEY));
      if (saved) return saved;
    } catch (_) {}

    var navLang = (navigator.languages && navigator.languages[0]) || navigator.language || "en";
    return normalize(navLang) || "en";
  }

  function applyLang(lang, persistAndSyncUrl) {
    var root = document.documentElement;
    root.setAttribute("data-lang", lang);
    root.setAttribute("lang", lang === "zh" ? "zh-Hans" : "en");

    if (persistAndSyncUrl) {
      try {
        window.localStorage.setItem(STORAGE_KEY, lang);
      } catch (_) {}

      try {
        var url = new URL(window.location.href);
        url.searchParams.set("lang", lang);
        window.history.replaceState(null, "", url.pathname + url.search + url.hash);
      } catch (_) {}
    }

    syncDocumentUI(lang);
  }

  function syncDocumentUI(lang) {
    var root = document.documentElement;
    var titleAttr = lang === "zh" ? "data-title-zh" : "data-title-en";
    var descAttr = lang === "zh" ? "data-desc-zh" : "data-desc-en";

    var nextTitle = root.getAttribute(titleAttr);
    if (nextTitle) document.title = nextTitle;

    var nextDesc = root.getAttribute(descAttr);
    var metaDesc = document.querySelector('meta[name="description"]');
    if (nextDesc && metaDesc) metaDesc.setAttribute("content", nextDesc);

    var buttons = document.querySelectorAll("[data-set-lang]");
    for (var i = 0; i < buttons.length; i++) {
      var btn = buttons[i];
      var active = btn.getAttribute("data-set-lang") === lang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    }

    var links = document.querySelectorAll("a[data-keep-lang]");
    for (var j = 0; j < links.length; j++) {
      var a = links[j];
      var base = a.getAttribute("data-href") || a.getAttribute("href").split("?")[0];
      a.setAttribute("data-href", base);
      a.setAttribute("href", base + "?lang=" + lang);
    }
  }

  var initialLang = detectInitialLang();
  document.documentElement.setAttribute("data-lang", initialLang);
  document.documentElement.setAttribute("lang", initialLang === "zh" ? "zh-Hans" : "en");

  document.addEventListener("DOMContentLoaded", function () {
    syncDocumentUI(initialLang);

    var buttons = document.querySelectorAll("[data-set-lang]");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener("click", function (e) {
        var target = normalize(e.currentTarget.getAttribute("data-set-lang"));
        if (target) applyLang(target, true);
      });
    }
  });
})();
