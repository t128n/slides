---
name: t128n-slides
description: >
  Create, edit, restyle, or brand terminal-native HTML slide decks using slides.js and slides.css.
  Trigger when asked to build a new deck, add or edit slides, render Mermaid/Pele diagrams on slides,
  or create a custom-styled or branded slide template based on t128n/slides.
---

# t128n Slides

Author `1280×720` terminal-native HTML slide decks powered by `slides.js` and `slides.css` (`open.css`, `t128n-reveal.css`, `reveal.js`, `pele.js`), with zero build step.

## Workflow

1. **Bootstrap the deck**:
   - For a new standalone deck, load `slides.css` (optional) and `slides.js` from jsDelivr (`https://cdn.jsdelivr.net/gh/t128n/slides@main/slides.{css,js}`) or locally. `slides.js` injects CSS, `.glyph-sprite`, `.deck-hud`, `.deck-counter`, `reveal.js`, and `pele.js` (when `.pele` exists) automatically.
   - For an existing deck, edit `<div class="slides">` directly.
   - For a custom-styled or branded template, read [references/theming.md](references/theming.md).
2. **Structure one idea per `<section>`**: pair a short assertion (`<h2>` or `.claim`) with one piece of evidence.
3. **Pick a layout variant** from [references/variants.md](references/variants.md) instead of ad-hoc CSS.
4. **Verify**: run `npm start` (or open the HTML file) and confirm light/dark (`t`), overview (`o`), rendered `.pele` diagrams, and clean heading/diff spacing.

## Design Rules

- **Keep one monospace size (`22.5px` / `1.5rem` cell grid)**: express hierarchy via weight, case, color, and `1px` rules (only `.fact-value` scales to `3 × --slide-line`).
- **Keep one border level**: place `<table>` and `.pele` directly on `<section>`, or use `[data-grid="2"]` for columns; reserve `<article>` for titled panes.
- **Use `.pele` for diagrams**: `slides.js` mounts `<div class="pele">` Mermaid blocks over a `36px` cell grid using `--pele-*` tokens; reserve `.diagram` SVGs for custom geometric specimens.
- **Keep `pre.diff` tags adjacent**: `<del>` and `<ins>` are `display: block` inside `white-space: pre`, so omit HTML newlines between `</del>` and `<ins>`.
- **Keep cover and end slides minimal**: render `.wordmark`, title, and a short subtitle without dividers or extra metadata.
- **Use `open.css` / `--slide-*` tokens with `light-dark()`**: keeps `[t]`, `[data-theme]`, and `?print-pdf` light printing working without duplicate palettes.

## Disclosed References

- [references/variants.md](references/variants.md) — HTML patterns for all slide variants (`claim`, `full`, `fact`, `quote`, `code`, `pre.diff`, grids, panes).
- [references/theming.md](references/theming.md) — creating custom themes via CSS tokens or forking a branded template.
- [../../docs/learn.md](../../docs/learn.md) and [../../docs/reference.md](../../docs/reference.md) — full architecture and export reference.
