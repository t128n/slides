# Learn

This guide teaches the concepts behind the slide template in reading order. Each section starts from the problem it solves.

## Why a terminal-native deck

Most HTML presentation decks either pull in a heavy build pipeline or style every slide like a marketing landing page. Drop-shadow cards, rounded corners, and arbitrary font sizes add visual noise instead of clarity.

This template builds a **Deck** on [`slides.js`](reference.md#slides-js) and [`slides.css`](reference.md#slides-js) over `open.css`, `t128n-reveal.css`, vendored `reveal.js`, and `pele`. You write plain semantic HTML in a single file with no build step, and every **Slide** inherits one monospace type size, one **Cell** grid, `1px` rules, and `0px` border radius.

This unlocks a deck where structure and contrast carry the argument, and opening the HTML file works anywhere—even over `file://`.

## The cell grid and fixed viewport

When every slide picks its own margins and font sizes, headings jump between slides and tables collide with captions.

A **Slide** is a fixed `1280×720` viewport governed by one **Cell** size: `22.5px` monospace type (`0.9375rem` at a `24px` root) and a `36px` (`1.5rem`) line height. Hierarchy comes from weight, case, color, and `1px` rules rather than font-size changes. Horizontal padding ([`--slide-pad-x`](reference.md#slide-tokens)) is `4ch` on every slide, and `grid-template-columns: minmax(0, 1fr)` keeps headings, tables, and diagrams aligned to the same left and right edges.

Standard content slides align to the top (`align-content: start`) so `<h2>` headings stay in a fixed position across slides. Cover slides ([`.wordmark`](reference.md#wordmark)), **Claim** slides ([`.claim`](reference.md#claim)), fact slides, and quote slides center vertically.

```html
<section>
  <h2>the grid is the interface</h2>
  <p>every block ends with one 1.5rem line of margin.</p>
  <p class="note">hierarchy comes from weight and colour.</p>
</section>
```

<details>
<summary>Aside: why reveal.js reset.css is omitted</summary>

`vendor/reveal.js/reset.css` is unlayered, so loading it would override `@layer open` in `open.css` and strip `<article>` pane borders, titles, and table rules. `open.css` already provides the reset and base layer.

</details>

This unlocks predictable alignment for every **Variant**, **Pane**, and **Diagram** you place on a **Slide**.

## Slide structure and variants

A deck made of identical bullet lists puts the audience to sleep. At the same time, inventing custom CSS per slide breaks visual consistency.

The template pairs **Claim** slides with evidence slides and provides four layout **Variants** via [`data-slide`](reference.md#data-slide):

- **Claim** ([`.claim`](reference.md#claim)): pairs a 5-row pixel [`claim-mark`](reference.md#claim-mark) with a bold statement and muted subline.
- **Fact** ([`data-slide="fact"`](reference.md#data-slide-fact)): anchors a single metric with [`.fact-value`](reference.md#fact-value) (snapped to `3 × --slide-line`) and [`.fact-label`](reference.md#fact-label).
- **Quote** ([`data-slide="quote"`](reference.md#data-slide-quote)): centers a `<blockquote>` with a `1px` left rule and `<cite>` attribution.
- **Code** ([`data-slide="code"`](reference.md#data-slide-code)): presents a short syntax-highlighted snippet using [`.tok-*`](reference.md#tok-classes) classes or [`pre.diff`](reference.md#pre-diff).
- **Full** ([`data-slide="full"`](reference.md#data-slide-full)): removes slide padding so a **Diagram** fills the entire `1280×720` canvas behind an `<h2>` heading.

```html
<section data-slide="fact">
  <p class="fact-value">1.5rem</p>
  <p class="fact-label">one cell height governs every line, rule and pane.</p>
  <p class="note">a single number anchors the room.</p>
</section>
```

You can also nest `<section>` elements inside a parent `<section>` to create a vertical stack, and add `.fragment` to reveal list items one line at a time.

This unlocks pacing: state a claim, prove it with a **Diagram**, metric, or code block, and move on.

## Panes, grids, and tables

Wrapping framed diagrams or tables inside bordered `<article>` containers creates two or three concentric `1px` borders.

Use each container for one job:

- Use an `<article>` **Pane** when you want a titled `1px` box (its first-child `<h3>` sits on the top border). Inside `<article>`, `<pre>` backgrounds and outer `<table>` side borders are stripped automatically so borders never stack.
- Use [`[data-grid="2"]`](reference.md#data-grid) (or `"3"`, `"4"`, `"sidebar"`) to split a slide into columns without adding outer borders.
- Put `<table>` directly on a **Slide** when the table's own rules are the structure.

```html
<div data-grid="2">
  <article>
    <h3>files</h3>
    <pre><code>index.html</code></pre>
  </article>
  <article>
    <h3>outputs</h3>
    <table>
      <tbody>
        <tr><td>screen</td><td><code>npm start</code></td></tr>
        <tr><td>pdf</td><td><code>?print-pdf</code></td></tr>
      </tbody>
    </table>
  </article>
</div>
```

This unlocks clean side-by-side comparisons without visual clutter.

## Diagrams with Pele

Hand-rolling `<svg>` boxes and arrows for architecture slides is slow, and hardcoded colors break when switching between light and dark **Schemes**.

Any element with [`.pele`](reference.md#pele) containing Mermaid syntax is rendered synchronously to SVG at load time by vendored `pele.js` (loaded automatically by [`slides.js`](reference.md#slides-js)). CSS custom properties (`--pele-*`) map Pele's palette directly to `open.css` tokens, and the container paints a `36px` cell grid behind the diagram.

```html
<section data-slide="full">
  <h2>architecture</h2>
  <div class="pele">
    flowchart LR
      A[open.css] -->|tokens + grid| B[t128n-reveal.css]
      B -->|slides| C[1280x720]
  </div>
</section>
```

<details>
<summary>Aside: when to use .diagram instead of .pele</summary>

Use [`.diagram`](reference.md#diagram) only for custom geometric specimens that are not Mermaid graphs, such as the `1:1` cell crop or pixel-glyph anatomy.

</details>

This unlocks maintainable diagrams that adapt to light and dark modes without re-rendering.

## Color schemes and print

Maintaining separate light and dark stylesheets leads to drift, and dark slides waste ink when exported to PDF.

`open.css` defines surfaces and ink with CSS `light-dark()`. The **Deck** follows the OS preference by default. Pressing `t` (or clicking `[t] theme` in the **HUD**) toggles `data-theme="light"` or `data-theme="dark"` on `<html>` and persists it in `localStorage`.

On individual **Panes** or elements, [`[data-theme]`](reference.md#data-theme) forces a **Scheme** for that subtree—for example, [`.swatch`](reference.md#swatch) uses it to show light and dark tokens side by side on one slide.

When printing (`⌘P` or `?print-pdf`), `t128n-reveal.css` forces `color-scheme: light` on the page, hides the **HUD**, expands fragments, and preserves explicit `[data-theme="dark"]` demos.

This completes the core loop: write one HTML **Deck** that works on screen, in overview (`o`), in both **Schemes**, and on paper.
