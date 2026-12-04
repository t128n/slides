# Guides

Task-oriented recipes. Each guide assumes you have read [Quick Start](quick-start.md).

## Add a Pele architecture diagram

**End result:** a full-slide Mermaid flowchart rendered over the `36px` cell grid.

**Assumes:** [Diagrams with Pele](learn.md#diagrams-with-pele) and [Slide structure and variants](learn.md#slide-structure-and-variants).

1. Add a `<section>` with [`data-slide="full"`](reference.md#data-slide-full) and a standard `<h2>` heading.
2. Place a [`div.pele`](reference.md#pele) inside it with Mermaid diagram syntax.

```html
<section data-slide="full">
  <h2>request flow</h2>
  <div class="pele">
    flowchart LR
      A[client] --> B[gateway]
      B --> C[service]
      B --> D[cache]
  </div>
</section>
```

`deck.js` mounts every `.pele` element on load, and `t128n-reveal.css` applies `--pele-*` tokens so the diagram switches between light and dark **Schemes** automatically.

## Export slides to PDF

**End result:** a landscape, light-mode PDF with one **Slide** per page and no **HUD** chrome.

**Assumes:** [Color schemes and print](learn.md#color-schemes-and-print).

1. Open the deck with `?print-pdf` appended to the URL (for example, `http://localhost:8000/index.html?print-pdf`).
2. Press `⌘P` (or `Ctrl+P`).
3. In the print dialog, choose **Landscape**, **Margins: None**, and enable **Background graphics**.

`t128n-reveal.css` restores `--slide-pad-x` and `--slide-pad-y` on `.pdf-page > section`, forces `color-scheme: light` on `:root`, hides [`.deck-hud`](reference.md#deck-hud) and [`.deck-counter`](reference.md#deck-counter), and prints one slide per page.

## Show light and dark tokens side by side

**End result:** two **Panes** on one **Slide**, one forced to `light` and one forced to `dark`.

**Assumes:** [Panes, grids, and tables](learn.md#panes-grids-and-tables) and [Color schemes and print](learn.md#color-schemes-and-print).

1. Create a two-column grid with [`[data-grid="2"]`](reference.md#data-grid).
2. Add two `<article class="swatch">` elements with [`data-theme="light"`](reference.md#swatch) and `data-theme="dark"`.
3. List tokens inside `<ul class="tokens">` using `.dot-*` swatches.

```html
<section>
  <h2>the tokens</h2>
  <div data-grid="2">
    <article class="swatch" data-theme="light">
      <p class="kicker">// light</p>
      <ul class="tokens">
        <li><span class="dot dot-bg"></span><code>--open-bg</code></li>
        <li><span class="dot dot-text"></span><code>--open-text</code></li>
        <li><span class="dot dot-accent"></span><code>--open-accent</code></li>
      </ul>
    </article>
    <article class="swatch" data-theme="dark">
      <p class="kicker">// dark</p>
      <ul class="tokens">
        <li><span class="dot dot-bg"></span><code>--open-bg</code></li>
        <li><span class="dot dot-text"></span><code>--open-text</code></li>
        <li><span class="dot dot-accent"></span><code>--open-accent</code></li>
      </ul>
    </article>
  </div>
  <p class="note">no second stylesheet. no duplicated palette.</p>
</section>
```

## Create a custom theme with CSS tokens

**End result:** a restyled **Deck** with custom colors, font, or spacing while still loading [`slides.js`](reference.md#slides-js) and [`slides.css`](reference.md#slides-js) from jsDelivr.

**Assumes:** [The cell grid and fixed viewport](learn.md#the-cell-grid-and-fixed-viewport) and [Color schemes and print](learn.md#color-schemes-and-print).

1. Load `slides.css` and `slides.js` in `<head>`.
2. Add an unlayered `<style>` or `custom.css` after `slides.css` that overrides [`--slide-*`](reference.md#slide-tokens) or `--open-*` tokens using `light-dark()`.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/t128n/slides@main/slides.css" />
<style>
  :root {
    --open-bg: light-dark(#faf8f5, #111214);
    --open-bg-panel: light-dark(#ffffff, #191b1f);
    --open-accent: light-dark(#c2410c, #fb923c);
    --open-font: "IBM Plex Mono", ui-monospace, monospace;
  }
</style>
<script src="https://cdn.jsdelivr.net/gh/t128n/slides@main/slides.js" defer></script>
```

Because `open.css` lives in `@layer open` and [`slides.js`](reference.md#slides-js) maps `--pele-*` and `--slide-*` to `--open-*` tokens, your overrides cascade into **Panes**, **Diagrams**, and both **Schemes** automatically.

## Fork the template for your own brand

**End result:** a self-hosted **Deck** template with your own wordmark, favicon, and custom **Variants**.

**Assumes:** [Why a terminal-native deck](learn.md#why-a-terminal-native-deck) and [Slide structure and variants](learn.md#slide-structure-and-variants).

1. Fork or clone `t128n/slides`.
2. Replace `favicon.svg` with your own square SVG icon.
3. Replace `#wordmark` inside [`slides.js`](reference.md#slides-js) (or pass your own `<svg class="glyph-sprite">` in `<body>`, which `slides.js` preserves when already present).
4. Add custom [`data-slide`](reference.md#data-slide) layout rules at the bottom of `css/t128n-reveal.css`:

```css
.reveal .slides section[data-slide="brand"] {
  align-content: center;
  border-inline-start: 4px solid var(--slide-accent);
}
```

Keep `vendor/reveal.js/reset.css` unloaded so `open.css` **Pane** borders and table rules stay intact.

