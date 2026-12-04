# Reference

Public HTML classes, `data-*` attributes, SVG symbols, CSS custom properties, and JS hooks exposed by `t128n-reveal.css`, `deck.js`, and `template.html`.

## Slide variants

### `data-slide` {#data-slide}

```html
<section data-slide="full | fact | quote | code">…</section>
```

Selects a slide layout **Variant** on a `<section>`. See [Slide structure and variants](learn.md#slide-structure-and-variants).

### `data-slide="full"` {#data-slide-full}

```html
<section data-slide="full">
  <h2>title</h2>
  <div class="pele">…</div>
</section>
```

Removes slide padding (`padding: 0`) so a `.pele` **Diagram** or `.diagram` SVG fills the entire `1280×720` canvas. Positions an optional first-child `<h2>` at `--slide-pad-x` / `--slide-pad-y`. See [Slide structure and variants](learn.md#slide-structure-and-variants).

### `data-slide="fact"` {#data-slide-fact}

```html
<section data-slide="fact">
  <p class="fact-value">1.5rem</p>
  <p class="fact-label">summary</p>
</section>
```

Centers a metric slide vertically. Pair with [`.fact-value`](reference.md#fact-value) and [`.fact-label`](reference.md#fact-label). See [Slide structure and variants](learn.md#slide-structure-and-variants).

### `data-slide="quote"` {#data-slide-quote}

```html
<section data-slide="quote">
  <blockquote><p>…</p></blockquote>
  <cite>author</cite>
</section>
```

Centers a `<blockquote>` (up to `48ch`) and `<cite>` attribution vertically. See [Slide structure and variants](learn.md#slide-structure-and-variants).

### `data-slide="code"` {#data-slide-code}

```html
<section data-slide="code">
  <h2>title</h2>
  <pre><code>…</code></pre>
</section>
```

Marks a code-focused slide. Combine with [`.tok-*`](reference.md#tok-classes) syntax classes or [`pre.diff`](reference.md#pre-diff). See [Slide structure and variants](learn.md#slide-structure-and-variants).

## Slide components

### `.claim` {#claim}

```html
<div class="claim">
  <div class="claim-mark">…</div>
  <div class="claim-copy">…</div>
</div>
```

Two-column grid (`auto minmax(0, 1fr)`, `4ch` gap) that centers a **Claim** vertically on its **Slide**. See [The cell grid and fixed viewport](learn.md#the-cell-grid-and-fixed-viewport).

### `.claim-mark` {#claim-mark}

Container for a `5`-cell-tall SVG pixel mark (`color: var(--slide-strong)`, `fill: currentColor`) inside [`.claim`](reference.md#claim). See [Slide structure and variants](learn.md#slide-structure-and-variants).

### `.claim-copy` {#claim-copy}

Container for the claim `<h2>` (`max-inline-size: 38ch`) and supporting `<p>` (`max-inline-size: 52ch`) inside [`.claim`](reference.md#claim). See [Slide structure and variants](learn.md#slide-structure-and-variants).

### `.wordmark` {#wordmark}

```html
<h1 class="wordmark">
  <span class="sr-only">t128n</span>
  <svg viewBox="0 0 18 5" aria-hidden="true"><use href="#wordmark" width="18" height="5" /></svg>
</h1>
```

Displays the `t128n` SVG wordmark at `3.5 × --slide-line` height without `open.css`'s `// ` heading prefix, and centers the **Slide** vertically. See [The cell grid and fixed viewport](learn.md#the-cell-grid-and-fixed-viewport).

### `.fact-value` {#fact-value}

Large tabular-numeral display metric (`3 × --slide-line` size and line height, bold, `--slide-strong`) for [`data-slide="fact"`](reference.md#data-slide-fact). See [Slide structure and variants](learn.md#slide-structure-and-variants).

### `.fact-label` {#fact-label}

Bold summary line (`max-inline-size: 48ch`) placed below [`.fact-value`](reference.md#fact-value). See [Slide structure and variants](learn.md#slide-structure-and-variants).

### `.kicker` {#kicker}

Uppercase tracked metadata line (`--slide-faint`, `letter-spacing: 0.08em`). Collapses the top margin of an immediately following heading or `.wordmark`. See [The cell grid and fixed viewport](learn.md#the-cell-grid-and-fixed-viewport).

### `.meta` {#meta}

Inline uppercase tracked metadata span (`--slide-faint`, `letter-spacing: 0.08em`). See [The cell grid and fixed viewport](learn.md#the-cell-grid-and-fixed-viewport).

### `.note` {#note}

Muted takeaway or caption paragraph (`--slide-muted`, `margin: 0`). See [The cell grid and fixed viewport](learn.md#the-cell-grid-and-fixed-viewport).

### `.muted`, `.faint`, `.accent` {#ink-helpers}

Color utility classes mapping to `--slide-muted`, `--slide-faint`, and `--slide-accent`. See [The cell grid and fixed viewport](learn.md#the-cell-grid-and-fixed-viewport).

### `.lede` {#lede}

Removes bottom margin on an introductory paragraph (`margin-block-end: 0`). See [The cell grid and fixed viewport](learn.md#the-cell-grid-and-fixed-viewport).

### `.bare-rule` {#bare-rule}

An `11ch × 2px` horizontal rule with a `1ch × 4px` raised notch at `6ch`. See [The cell grid and fixed viewport](learn.md#the-cell-grid-and-fixed-viewport).

### `.tags`, `.tag`, `data-status` {#tags}

```html
<div class="tags">
  <span class="tag" data-status="ok">done</span>
</div>
```

Flex-wrapped row (`.tags`) of `1px`-bordered inline status badges (`.tag`). `data-status` accepts `ok`, `warn`, `error`, or `info` from `open.css`. See [Panes, grids, and tables](learn.md#panes-grids-and-tables).

### `pre.diff` {#pre-diff}

```html
<pre class="diff"><del>old</del><ins>new</ins></pre>
```

Renders block-level `<del>` (`- `) and `<ins>` (`+ `) lines inside `<pre>`. Place `<del>` and `<ins>` adjacent with no HTML newlines between them. See [Slide structure and variants](learn.md#slide-structure-and-variants).

### `.tok-com`, `.tok-key`, `.tok-str`, `.tok-num`, `.tok-fn`, `.tok-dim` {#tok-classes}

Syntax highlighting token classes for `<code>` blocks, mapped to `--slide-faint`, `--open-accent`, `--open-success`, `--open-warning`, `--open-info`, and `--slide-muted`. See [Slide structure and variants](learn.md#slide-structure-and-variants).

## Diagrams and grids

### `.pele` {#pele}

```html
<div class="pele">
  flowchart LR
    A --> B
</div>
```

Mermaid diagram container mounted synchronously by `deck.js` via `window.pele.mount()`. Paints a `36px` cell grid and maps `--pele-*` tokens to `open.css`. See [Diagrams with Pele](learn.md#diagrams-with-pele).

### `.diagram` {#diagram}

```html
<svg class="diagram" viewBox="0 0 1080 396" width="1080" height="396">…</svg>
```

Responsive inline SVG container (`inline-size: 100%`, `max-block-size: 460px`) with helper classes `.frame`, `.rule-line`, `.ink-line`, `.accent-line`, `.dashed-line`, `.panel`, `.fill-ink`, `.fill-muted`, `.fill-faint`, `.fill-panel`, `.muted-fill`, `.faint-fill`, and `.accent-fill`. See [Diagrams with Pele](learn.md#diagrams-with-pele).

### `[data-grid]`, `[data-align="center"]` {#data-grid}

```html
<div data-grid="2" data-align="center">…</div>
```

Restores `open.css` grid columns (`auto`, `"2"`, `"3"`, `"4"`, `"sidebar"`) inside the fixed `1280px` slide canvas so narrow browser windows do not collapse columns. See [Panes, grids, and tables](learn.md#panes-grids-and-tables).

### `.swatch`, `[data-theme]` {#swatch}

```html
<article class="swatch" data-theme="dark">…</article>
```

Forces `light` or `dark` **Scheme** on an `<article>` **Pane** (`background: var(--slide-bg)`). Combine with `<ul class="tokens">` and `.dot-bg`, `.dot-panel`, `.dot-text`, `.dot-accent`. See [Color schemes and print](learn.md#color-schemes-and-print).

## Chrome and scripts

### `slides.js`, `slides.css` {#slides-js}

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/t128n/slides@main/slides.css" />
<script src="https://cdn.jsdelivr.net/gh/t128n/slides@main/slides.js" defer></script>
```

Single-entry loader and CSS bundle. Resolves `vendor/reveal.js/`, `css/`, `favicon.svg`, and `vendor/pele/pele.js` (when `.pele` is present) relative to its own URL, injects `.glyph-sprite`, `.deck-hud`, and `.deck-counter`, and initializes `Reveal`. The `<link>` is optional; omitting it causes `slides.js` to inject the CSS before revealing `.reveal`. Add `data-slides-css` to a custom `<link rel="stylesheet" data-slides-css href="brand.css" />` to skip `open.css` and `t128n-reveal.css` while keeping `reveal.js` and `pele.js` initialization. See [Why a terminal-native deck](learn.md#why-a-terminal-native-deck).

### `.deck-hud`, `[data-deck-action]` {#deck-hud}

Fixed bottom-left **HUD** bar containing the `.hud-brand` wordmark link and `[data-deck-action="theme"]` / `[data-deck-action="overview"]` buttons. Hidden when printing. See [Color schemes and print](learn.md#color-schemes-and-print).

### `.deck-counter` {#deck-counter}

Fixed bottom-right tabular monospace slide counter (`current / total`), updated on `ready` and `slidechanged` by `deck.js`. Hidden when printing. See [The cell grid and fixed viewport](learn.md#the-cell-grid-and-fixed-viewport).

### `window.deck` {#window-deck}

The initialized `Reveal` instance exposed by `js/deck.js` (`1280×720`, `transition: "none"`, `hash: true`, `overview: true`). See [Why a terminal-native deck](learn.md#why-a-terminal-native-deck).

### `#wordmark`, `#g0`–`#g9`, `#g-gt`, `#g-slash` {#svg-symbols}

Inlined `<symbol>` definitions inside `.glyph-sprite` for the `t128n` wordmark and 5-row pixel glyphs used by [`.claim-mark`](reference.md#claim-mark). See [Slide structure and variants](learn.md#slide-structure-and-variants).

### `--slide-*` tokens {#slide-tokens}

CSS custom properties on `:root` in `css/t128n-reveal.css` aliasing `open.css` tokens:

- Colors: `--slide-bg`, `--slide-panel`, `--slide-border`, `--slide-fg`, `--slide-strong`, `--slide-muted`, `--slide-faint`, `--slide-accent`.
- Type and layout: `--slide-font`, `--slide-size`, `--slide-line`, `--slide-pad-y`, `--slide-pad-x` (`4ch`).

See [The cell grid and fixed viewport](learn.md#the-cell-grid-and-fixed-viewport) and [Color schemes and print](learn.md#color-schemes-and-print).
