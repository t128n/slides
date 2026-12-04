---
name: t128n-slides
description: >
  Create, edit, and structure terminal-native slide decks using the t128n / open.css / reveal.js / pele template.
  Use this skill whenever the user asks to create a new presentation or slide deck, add or edit slides,
  turn notes or architecture into slides, add a Mermaid/Pele diagram to a deck, or export slides to PDF
  in a t128n slides repository—even if they don't mention reveal.js, open.css, or pele by name.
---

# t128n Slides

Author `1280×720` terminal-native HTML slide decks built on `open.css`, `t128n-reveal.css`, `reveal.js`, and `pele`.
There is no build step and no custom `font-size` styling: hierarchy comes from weight, case, color, `1px` rules, and layout variants.

## Workflow

1. **Use `t128n-slides.js` (and optional `t128n-slides.css`)** for new standalone decks—either locally (`t128n-slides.css` + `t128n-slides.js`) or via jsDelivr (`https://cdn.jsdelivr.net/gh/t128n/slides-template@main/t128n-slides.{css,js}`). You do not need to duplicate the SVG glyph sprite, `.deck-hud`, `.deck-counter`, or `reveal.js`/`pele.js` `<script>` tags; `t128n-slides.js` injects them automatically. When adding to an existing deck, edit `<div class="slides">` directly.
2. **Pick one idea per `<section>`**. Pair a short assertion (`<h2>` or `.claim`) with a single piece of evidence (diagram, metric, quote, code, or table).
3. **Choose a slide variant** from [references/variants.md](references/variants.md) instead of inventing custom CSS.
4. **Verify visually** by running `npm start` (or opening the HTML file directly) and checking both light and dark modes (`t` key) plus overview (`o` key).

## Core Rules (and Why They Matter)

- **Do not add `font-size` rules** to slide content (except `.fact-value`, which is already snapped to `3 × --slide-line`). `open.css` locks the `1ch × 1.5rem` cell grid at a `24px` root (`22.5px` text, `36px` line height); arbitrary font sizes break vertical rhythm.
- **Do not load `vendor/reveal.js/reset.css`**. It is unlayered and overrides `@layer open`, stripping `<article>` pane borders, titles, and table rules.
- **Avoid nested borders**. Do not wrap a `<table>` or framed diagram inside an `<article>` pane when the table or diagram already has its own rules/frame. Put `<table>` directly on the `<section>`, or use `[data-grid="2"]` for side-by-side layout.
- **Use `.pele` for diagrams, not hand-rolled `<svg>` boxes/arrows**. `js/deck.js` mounts `<div class="pele">` Mermaid blocks synchronously via `pele.js` over a `36px` cell grid and maps `--pele-*` tokens to `open.css` so diagrams adapt to light and dark schemes automatically. Reserve `.diagram` SVGs for custom geometric specimens.
- **Keep `pre.diff` tags on one line**. `<del>` and `<ins>` are `display: block` inside `white-space: pre`, so HTML newlines between `</del>` and `<ins>` render as blank lines.
- **Keep cover and end slides clean**. Use `.wordmark`, title, and a short subtitle—skip decorative dividers (`<hr>`) and fake metadata lines.
- **Respect `light-dark()`**. Never hardcode hex colors; use `open.css` / `--slide-*` tokens so `[t] theme`, `[data-theme]`, and `?print-pdf` light printing work automatically.

## Reference & Docs

- Read [references/variants.md](references/variants.md) when choosing or writing slide markup.
- For full architecture, guides, and token reference, see [../../docs/learn.md](../../docs/learn.md) and [../../docs/reference.md](../../docs/reference.md).
