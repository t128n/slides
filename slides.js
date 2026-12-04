/* slides.js — single-script loader and runtime for t128n slide decks.
 *
 * Usage (standalone via jsDelivr or local):
 *   <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/t128n/slides@main/slides.css" />
 *   <script src="https://cdn.jsdelivr.net/gh/t128n/slides@main/slides.js" defer></script>
 *
 * The stylesheet link is optional; if omitted, this script injects the CSS
 * relative to its own URL.
 */

(() => {
  const root = document.documentElement;
  const STORAGE_KEY = "t128n-slides-theme";
  const currentSrc = document.currentScript && document.currentScript.src;
  const baseUrl = new URL("./", currentSrc || window.location.href).href;

  function asset(path) {
    return new URL(path, baseUrl).href;
  }

  function readTheme() {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch {
      return null;
    }
  }

  function writeTheme(value) {
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch {
      /* ignore storage errors on file:// or private mode */
    }
  }

  const stored = readTheme();
  if (stored === "light" || stored === "dark") {
    root.dataset.theme = stored;
  }

  function loadStyle(path) {
    return new Promise((resolve) => {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = asset(path);
      link.onload = resolve;
      link.onerror = resolve;
      document.head.appendChild(link);
    });
  }

  function loadScript(path) {
    return new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = asset(path);
      script.onload = resolve;
      script.onerror = () => reject(new Error(`Failed to load ${path}`));
      document.head.appendChild(script);
    });
  }

  function ensureFavicon() {
    if (document.querySelector('link[rel*="icon"]')) return;
    const link = document.createElement("link");
    link.rel = "icon";
    link.type = "image/svg+xml";
    link.href = asset("favicon.svg");
    document.head.appendChild(link);
  }

  const SPRITE_HTML = `<svg class="glyph-sprite" aria-hidden="true" focusable="false">
    <defs>
      <symbol id="wordmark" viewBox="0 0 18 5">
        <g fill-opacity=".22">
          <rect x="1" y="3" width="2" height="1" />
          <rect x="8" y="3" width="2" height="1" />
          <rect x="12" y="3" width="1" height="1" />
          <rect x="16" y="3" width="1" height="2" />
        </g>
        <rect x="0" y="0" width="1" height="5" />
        <rect x="0" y="1" width="3" height="1" />
        <rect x="0" y="4" width="3" height="1" />
        <rect x="4" y="0" width="1" height="1" />
        <rect x="5" y="0" width="1" height="5" />
        <rect x="7" y="0" width="3" height="1" />
        <rect x="9" y="1" width="1" height="1" />
        <rect x="7" y="2" width="3" height="1" />
        <rect x="7" y="3" width="1" height="1" />
        <rect x="7" y="4" width="3" height="1" />
        <rect x="11" y="0" width="3" height="1" />
        <rect x="11" y="2" width="3" height="1" />
        <rect x="11" y="4" width="3" height="1" />
        <rect x="11" y="0" width="1" height="5" />
        <rect x="13" y="0" width="1" height="5" />
        <rect x="15" y="1" width="3" height="1" />
        <rect x="15" y="1" width="1" height="4" />
        <rect x="17" y="1" width="1" height="4" />
      </symbol>
      <symbol id="g0" viewBox="0 0 3 5"><path fill-opacity=".22" d="M1 2h1v1h-1zM1 3h1v1h-1z"/><path d="M0 0h3v1h-3zM0 1h1v1h-1zM2 1h1v1h-1zM0 2h1v1h-1zM2 2h1v1h-1zM0 3h1v1h-1zM2 3h1v1h-1zM0 4h3v1h-3z"/></symbol>
      <symbol id="g1" viewBox="0 0 2 5"><path d="M0 0h2v1h-2zM1 1h1v1h-1zM1 2h1v1h-1zM1 3h1v1h-1zM1 4h1v1h-1z"/></symbol>
      <symbol id="g2" viewBox="0 0 3 5"><path fill-opacity=".22" d="M1 3h2v1h-2z"/><path d="M0 0h3v1h-3zM2 1h1v1h-1zM0 2h3v1h-3zM0 3h1v1h-1zM0 4h3v1h-3z"/></symbol>
      <symbol id="g3" viewBox="0 0 3 5"><path fill-opacity=".22" d="M0 3h2v1h-2z"/><path d="M0 0h3v1h-3zM2 1h1v1h-1zM0 2h3v1h-3zM2 3h1v1h-1zM0 4h3v1h-3z"/></symbol>
      <symbol id="g4" viewBox="0 0 3 5"><path d="M0 0h1v1h-1zM2 0h1v1h-1zM0 1h1v1h-1zM2 1h1v1h-1zM0 2h3v1h-3zM2 3h1v1h-1zM2 4h1v1h-1z"/></symbol>
      <symbol id="g5" viewBox="0 0 3 5"><path fill-opacity=".22" d="M0 3h2v1h-2z"/><path d="M0 0h3v1h-3zM0 1h1v1h-1zM0 2h3v1h-3zM2 3h1v1h-1zM0 4h3v1h-3z"/></symbol>
      <symbol id="g6" viewBox="0 0 3 5"><path fill-opacity=".22" d="M1 3h1v1h-1z"/><path d="M0 0h3v1h-3zM0 1h1v1h-1zM0 2h3v1h-3zM0 3h1v1h-1zM2 3h1v1h-1zM0 4h3v1h-3z"/></symbol>
      <symbol id="g7" viewBox="0 0 3 5"><path d="M0 0h3v1h-3zM2 1h1v1h-1zM2 2h1v1h-1zM2 3h1v1h-1zM2 4h1v1h-1z"/></symbol>
      <symbol id="g8" viewBox="0 0 3 5"><path fill-opacity=".22" d="M1 3h1v1h-1z"/><path d="M0 0h3v1h-3zM0 1h1v1h-1zM2 1h1v1h-1zM0 2h3v1h-3zM0 3h1v1h-1zM2 3h1v1h-1zM0 4h3v1h-3z"/></symbol>
      <symbol id="g9" viewBox="0 0 3 5"><path fill-opacity=".22" d="M0 3h2v1h-2z"/><path d="M0 0h3v1h-3zM0 1h1v1h-1zM2 1h1v1h-1zM0 2h3v1h-3zM2 3h1v1h-1zM0 4h3v1h-3z"/></symbol>
      <symbol id="g-slash" viewBox="0 0 3 5"><path d="M2 0h1v1h-1zM2 1h1v1h-1zM1 2h1v1h-1zM0 3h1v1h-1zM0 4h1v1h-1z"/></symbol>
      <symbol id="g-gt" viewBox="0 0 3 5"><path fill-opacity=".22" d="M0 2h1v1h-1zM0 3h1v1h-1z"/><path d="M0 0h1v1h-1zM1 1h1v1h-1zM2 2h1v1h-1zM1 3h1v1h-1zM0 4h1v1h-1z"/></symbol>
    </defs>
  </svg>`;

  const HUD_HTML = `<div class="deck-hud">
    <a class="hud-brand" href="#/" aria-label="t128n slides">
      <svg class="hud-wordmark" viewBox="0 0 18 5" aria-hidden="true">
        <use href="#wordmark" width="18" height="5" />
      </svg>
    </a>
    <button type="button" data-deck-action="theme">[t] theme</button>
    <button type="button" data-deck-action="overview">[o] overview</button>
  </div>
  <div class="deck-counter" aria-label="slide number"></div>`;

  function ensureChrome() {
    if (!document.querySelector(".glyph-sprite")) {
      document.body.insertAdjacentHTML("afterbegin", SPRITE_HTML);
    }
    if (!document.querySelector(".deck-hud")) {
      document.body.insertAdjacentHTML("beforeend", HUD_HTML);
    }
  }

  function currentTheme() {
    const explicit = root.getAttribute("data-theme");
    if (explicit === "light" || explicit === "dark") return explicit;
    return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  }

  function toggleTheme() {
    const next = currentTheme() === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    writeTheme(next);
  }

  async function boot() {
    ensureFavicon();

    const hasCustomStyles = Boolean(
      document.querySelector('link[rel="stylesheet"][data-slides-css]')
    );
    const hasDefaultStyles = Boolean(
      document.querySelector('link[rel="stylesheet"][href*="slides.css"], link[rel="stylesheet"][href*="t128n-reveal.css"]')
    );

    const revealEl = document.querySelector(".reveal");
    if (hasCustomStyles) {
      if (!document.querySelector('link[rel="stylesheet"][href*="reveal.css"]') && revealEl) {
        revealEl.style.visibility = "hidden";
        await loadStyle("vendor/reveal.js/reveal.css");
      }
    } else if (!hasDefaultStyles && revealEl) {
      revealEl.style.visibility = "hidden";
      await Promise.all([
        loadStyle("vendor/reveal.js/reveal.css"),
        loadStyle("https://cdn.jsdelivr.net/gh/t128n/open.css@main/open.css"),
        loadStyle("css/t128n-reveal.css"),
      ]);
    }

    ensureChrome();

    const tasks = [];
    if (!window.Reveal) {
      tasks.push(loadScript("vendor/reveal.js/reveal.js"));
    }
    if (!window.pele && document.querySelector(".pele")) {
      tasks.push(loadScript("vendor/pele/pele.js"));
    }
    await Promise.all(tasks);

    const deck = new window.Reveal({
      width: 1280,
      height: 720,
      margin: 0.03,
      center: false,
      controls: false,
      progress: false,
      slideNumber: false,
      hash: true,
      history: true,
      transition: "none",
      backgroundTransition: "none",
      keyboard: true,
      touch: true,
      overview: true,
      pdfSeparateFragments: false,
    });

    await deck.initialize();
    window.deck = deck;

    if (revealEl) {
      revealEl.style.visibility = "";
    }

    if (window.pele) {
      document.querySelectorAll(".pele").forEach((el) => {
        const src = el.textContent.trim();
        if (!src) return;
        try {
          window.pele.mount(el, src);
        } catch (err) {
          console.error("pele mount error:", err);
        }
      });
    }

    const counterEl = document.querySelector(".deck-counter");
    function paintCounter() {
      if (!counterEl) return;
      const current = deck.getSlidePastCount() + 1;
      const total = deck.getTotalSlides();
      counterEl.textContent = `${current} / ${total}`;
    }

    paintCounter();
    deck.on("ready", paintCounter);
    deck.on("slidechanged", paintCounter);

    document.querySelectorAll("[data-deck-action]").forEach((button) => {
      button.addEventListener("click", () => {
        const action = button.dataset.deckAction;
        if (action === "theme") toggleTheme();
        if (action === "overview") deck.toggleOverview();
      });
    });

    document.addEventListener("keydown", (event) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target;
      if (target instanceof Element && target.closest("input, textarea, select, [contenteditable]")) {
        return;
      }
      if (event.key === "t" || event.key === "T") {
        event.preventDefault();
        toggleTheme();
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})();
