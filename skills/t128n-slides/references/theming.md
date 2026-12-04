# Custom Themes and Branded Templates

Choose token overrides when you only want different colors, typography, or spacing; fork when you need a custom wordmark, favicon, or layout variants.

## 1. Custom theme over `slides.js` / `slides.css`

Load `slides.css` and `slides.js` (locally or via jsDelivr), then override `--open-*` or `--slide-*` tokens in an unlayered `<style>` or `custom.css` after `slides.css`. Because `open.css` lives in `@layer open`, unlayered `:root` tokens win without specificity fights and cascade into panes, `.pele` diagrams, and both `light` / `dark` schemes.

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

Keep `light-dark()` on color tokens so `[t]` theme switching and `?print-pdf` light printing continue to work.

## 2. Branded template fork

1. Fork or clone `https://github.com/t128n/slides`.
2. Replace `favicon.svg` with a square SVG icon.
3. Replace `#wordmark` inside `slides.js`, or place your own `<svg class="glyph-sprite">` in `<body>` (`slides.js` keeps an existing sprite).
4. Add custom `data-slide="..."` rules at the bottom of `css/t128n-reveal.css`:

```css
.reveal .slides section[data-slide="brand"] {
  align-content: center;
  border-inline-start: 4px solid var(--slide-accent);
}
```

5. Keep `vendor/reveal.js/reset.css` unloaded so `open.css` `@layer open` pane borders and table rules stay intact.
