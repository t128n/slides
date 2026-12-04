# Quick Start

**End result:** a working 1280×720 terminal-native slide deck running locally with light/dark mode, overview, and Mermaid diagrams.

No install or build step is required. `reveal.js` and `pele` are vendored in `vendor/`.

## 1. Copy the starter deck

Copy [`template.html`](../template.html) to a new file or edit [`index.html`](../index.html) directly.

## 2. Add a slide

Add a `<section>` inside `<div class="slides">`. Use semantic HTML for standard slides, or set [`data-slide`](reference.md#data-slide) for a [Variant](learn.md#slide-structure-and-variants):

```html
<section>
  <h2>one claim per slide</h2>
  <p>plain prose with <code>inline code</code> and <kbd>kbd</kbd>.</p>
  <ul>
    <li class="fragment">first point</li>
    <li class="fragment">second point</li>
  </ul>
  <p class="note">a closing line that qualifies the claim.</p>
</section>
```

For a diagram, add a [`.pele`](reference.md#pele) block with Mermaid syntax:

```html
<section data-slide="full">
  <h2>architecture</h2>
  <div class="pele">
    flowchart LR
      A[input] --> B[process] --> C[output]
  </div>
</section>
```

## 3. Open the deck

Start a static server or open the file directly in a browser:

```sh
npm start
# open http://localhost:8000
```

Press `→` to advance, `o` for overview, and `t` to toggle [Scheme](learn.md#color-schemes-and-print).

## Next

- Read [Learn](learn.md) to understand the grid, variants, and styling rules.
- Browse [Guides](guides.md) for common tasks such as PDF export.
- Look up classes, attributes, and tokens in [Reference](reference.md).
