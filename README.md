# t128n slides

A terminal-native reveal.js deck built on `open.css`, `t128n-reveal.css`, and `pele`.

## Use via jsDelivr

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="color-scheme" content="light dark" />
    <title>my deck</title>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/t128n/slides@main/slides.css" />
    <script src="https://cdn.jsdelivr.net/gh/t128n/slides@main/slides.js" defer></script>
  </head>
  <body>
    <div class="reveal">
      <div class="slides">
        <section>
          <h2>hello</h2>
        </section>
      </div>
    </div>
  </body>
</html>
```

The stylesheet link is optional; `slides.js` injects CSS, the SVG glyph sprite, the HUD, `reveal.js`, and `pele.js` automatically.

## Documentation

- [Quick Start](docs/quick-start.md) — copy `template.html`, add slides, and run locally.
- [Learn](docs/learn.md) — the cell grid, slide variants, panes, Pele diagrams, schemes, and print.
- [Guides](docs/guides.md) — task-oriented recipes (Pele diagrams, PDF export, theme swatches).
- [Reference](docs/reference.md) — classes, `data-*` attributes, SVG symbols, CSS tokens, and JS hooks.
- [Glossary](GLOSSARY.md) — exact terms used across the docs.

## Run

```sh
npm start
# open http://localhost:8000
```

Or open `index.html` directly over `file://`.

Keys: `→` next, `o` overview, `t` light/dark, `f` fullscreen, `Esc` exit overview.

## Structure

```
slides.js                single-script loader (CSS, sprite, HUD, reveal.js, pele.js)
slides.css               optional single CSS bundle
index.html               showcase deck
template.html            starter deck
favicon.svg              t128n square
css/open.css             tokens + classless TUI, vendored unchanged
css/t128n-reveal.css     slide shell, variants, pele theme, chrome, print rules
js/deck.js               legacy standalone init (superseded by slides.js)
vendor/reveal.js/        reveal.css, reveal.js (UMD), LICENSE
vendor/pele/             pele.js (global bundle), LICENSE
docs/                    documentation and URL list
scripts/check-docs.py    docs link and cross-link check
```

## Credits

- [reveal.js](https://revealjs.com/) — MIT, Hakim El Hattab.
- [Pele](https://pele.run/) — MIT, Obsidian.
- [open.css](https://github.com/t128n/t128n) — token and TUI layer.
- Visual language — [t128n.dev](https://t128n.dev/), [opencode.ai](https://opencode.ai/), [opentui.com](https://opentui.com/).
