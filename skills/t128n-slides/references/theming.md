# Custom CI-Compliant Slide Systems

Use `slides.js` as the runtime engine (`reveal.js`, `pele.js`, HUD, counter, theme toggle) while replacing the terminal-native design language with your own corporate identity (CI) stylesheet.

## 1. Replace `slides.css` with `brand.css`

Load your own `brand.css` with `data-slides-css` before `slides.js`. When `data-slides-css` is present, `slides.js` skips `open.css` and `t128n-reveal.css` and loads only `vendor/reveal.js/reveal.css`, `reveal.js`, and `pele.js`:

```html
<link rel="stylesheet" data-slides-css href="brand.css" />
<script src="https://cdn.jsdelivr.net/gh/t128n/slides@main/slides.js" defer></script>
```

## 2. Invariants to keep in `brand.css`

Even with a completely different visual language (sans-serif fonts, rounded cards, brand palette), preserve these structural rules:

1. **Consistent slide padding & grid**: set `display: grid !important; grid-template-columns: minmax(0, 1fr);` and symmetric `--slide-pad-x` / `--slide-pad-y` on `.reveal .slides > section`.
2. **Predictable vertical alignment**: top-align content slides (`align-content: start`) so headings stay fixed across slides; center cover, `data-slide="fact"`, and `data-slide="quote"`.
3. **Full-bleed diagrams**: set `padding: 0; align-content: stretch;` on `section[data-slide="full"]`.
4. **Pele theme mapping**: map `--pele-bg`, `--pele-fg`, `--pele-muted`, `--pele-line`, `--pele-surface`, `--pele-border`, `--pele-accent`, `--pele-font`, and `--pele-radius` on `.reveal .pele` to your CI tokens.
5. **Single border level**: avoid wrapping already-bordered tables or diagrams inside bordered card containers.
6. **Print rules**: restore slide padding on `html.reveal-print .reveal .pdf-page > section` and hide `.deck-hud` / `.deck-counter` in `@media print`.

## 3. Custom logo and chrome

Place your own `<svg class="glyph-sprite">` or `.deck-hud` in `<body>` if you want custom branding; `slides.js` preserves existing elements instead of injecting defaults.
