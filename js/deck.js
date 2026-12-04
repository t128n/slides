/* deck.js — reveal.js init, the theme key and the pixel slide counter.
 *
 *   t  toggle light / dark (persisted; otherwise the OS decides)
 *   o  overview (built into reveal.js)
 *
 * No modules, no build step: vendor/reveal.js/reveal.js is the UMD build.
 */

(() => {
  const root = document.documentElement;
  const STORAGE_KEY = "t128n-slides-theme";

  // Storage can throw on file:// or in private mode; the deck must survive.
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
      /* no persistence; the toggle still works for this view */
    }
  }

  const stored = readTheme();
  if (stored === "light" || stored === "dark") {
    root.dataset.theme = stored;
  }

  const deck = new Reveal({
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

  deck.initialize();
  window.deck = deck;

  // --- pele diagrams -----------------------------------------------------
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

  // --- slide counter -----------------------------------------------------
  const counterEl = document.querySelector(".deck-counter");

  function paintCounter() {
    if (!counterEl) return;
    const current = deck.getSlidePastCount() + 1;
    const total = deck.getTotalSlides();
    counterEl.textContent = `${current} / ${total}`;
  }

  deck.on("ready", paintCounter);
  deck.on("slidechanged", paintCounter);

  // --- theme -------------------------------------------------------------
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
})();
