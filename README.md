# t128n slides

A reveal.js deck built on the t128n/opencode terminal language: the pixel wordmark,
one monospace size, a 1.5rem cell grid, 1px rules, `article` panes with their titles
on the border, and `open.css` as the only source of colour and rhythm.

- `index.html` — the showcase: five rules, each as a claim slide followed by evidence.
- `template.html` — the same shell as a five-slide starter.

reveal.js 6.0.2 is vendored in `vendor/`; there is no install and no build step.

## Run

```sh
python3 -m http.server 8000
# open http://localhost:8000
```

or just `open index.html` — the vendored UMD build works from `file://` too.
`npm start` runs the same server without installing anything.

Keys: `→` next, `o` overview, `t` light/dark, `f` fullscreen, `Esc` exit overview.

## Structure

```
index.html               showcase deck
template.html            starter deck
favicon.svg              the t128n square
css/open.css             tokens + classless TUI, vendored unchanged
css/t128n-reveal.css     slide shell, claim layout, chrome, print rules
js/deck.js               reveal init, theme key, pixel slide counter
vendor/reveal.js/        reveal.css, reveal.js (UMD), LICENSE
```

`vendor/reveal.js/reset.css` is deliberately not loaded: its unlayered reset
overrides `open.css` (which lives in `@layer open`) and strips the pane borders,
titles and table rules. `open.css` is already a complete reset and base.

## The shape of a deck

The showcase is not a feature list. It is five numbered rules, each split into a
claim slide and an evidence slide:

```
title
thesis
01  one surface, one grid.          evidence: the canvas
02  hierarchy is weight, not size.  evidence: the specimen
03  draw the structure.             evidence: the mark
04  one palette, two schemes.       evidence: the tokens
05  if it doesn't print, it isn't finished.  evidence: the kit
appendix: sequence, state
end
```

Copy a claim, then copy an evidence slide. One idea per slide; the next slide
keeps the promise.

## Type

There is one size: `--open-font-size` at a 24px root, i.e. 22.5px with a 36px
line. Hierarchy comes from weight, case, colour, spacing and rules. Do not add
`font-size` to slide content.

Headings get their `// ` prefix from `open.css`. The wordmark is the only display
element; the claim marks are SVG glyphs, not type.

## Panes and grids

An `<article>` with a heading as its first child is an `open.css` pane. The
heading sits on the border; the pane gets the 1px frame, cell padding and
0 radius for free.

```html
<article>
  <h3>wireframe</h3>
  <svg class="diagram" viewBox="0 0 900 324" width="900" height="324">…</svg>
</article>
```

Use `data-grid="2"` for equal columns, or `data-grid="sidebar"` for a 28ch rail.
The deck restores those grids under `.reveal` so a narrow browser window does not
collapse the fixed 1280×720 canvas.

## Glyphs

`t128n` is a 5-row pixel typeface. The wordmark and digit symbols are inlined as
SVG `<symbol>`s at the top of both decks:

| id | glyph |
| --- | --- |
| `#wordmark` | the t128n wordmark |
| `#g0` … `#g9` | pixel digits |
| `#g-slash` | `/` |
| `#g-gt` | `>` |

The claim numbers use them directly; `js/deck.js` assembles the slide counter
from the digit symbols. Shapes and the 22% shadow rule come from
[t128n/src/lib/glyphs.ts](https://github.com/t128n/t128n/blob/main/src/lib/glyphs.ts).
To add a glyph, paste its `<symbol>` into the sprite and give it a width in
`DIGIT_WIDTH` if the counter needs it.

## Claims

```html
<div class="claim">
  <div class="claim-mark">
    <svg viewBox="0 0 6 5" role="img" aria-label="01">
      <use href="#g0" width="3" height="5" />
      <use href="#g1" x="4" width="2" height="5" />
    </svg>
  </div>
  <div class="claim-copy">
    <h2>one surface, one grid.</h2>
    <p class="muted">every element lands on the same 1.5rem cell.</p>
  </div>
</div>
```

The mark is `5` cells tall; the quote is the same 22.5px as everything else,
bold. `t` switches schemes; `o` opens the overview.

## Theme

`open.css` follows the OS by default. There is no `data-theme` in the HTML until
you press `t`; that writes an explicit `light` or `dark` to `localStorage`.
`data-theme` on any subtree still forces a scheme — the token slide uses it to
show both panes at once.

## Print / PDF

Open `index.html?print-pdf`, then print with landscape, no margins and
"background graphics" enabled. The deck restores its gutters on the `.pdf-page`
wrapper, forces a light page while keeping explicit dark swatches dark, and
prints one slide per page (fragments are expanded, not duplicated).

## Update

```sh
# open.css — from the t128n site
curl -fsSL https://raw.githubusercontent.com/t128n/t128n/main/src/styles/open.css \
  -o css/open.css

# reveal.js — only these files are needed
npm pack reveal.js@6.0.2
tar -xzf reveal.js-6.0.2.tgz
cp package/dist/{reveal.css,reveal.js} vendor/reveal.js/
cp package/LICENSE vendor/reveal.js/LICENSE
```

## Credits

- reveal.js — MIT, Hakim El Hattab.
- open.css — the token and TUI layer, from
  [t128n/t128n](https://github.com/t128n/t128n).
- Glyph shapes — the t128n wordmark typeface, from
  [t128n.dev/glyphs](https://t128n.dev/glyphs/).
- Visual language — [t128n.dev](https://t128n.dev/),
  [opencode.ai](https://opencode.ai/), [opentui.com](https://opentui.com/).
- Font: `Ioskeley Mono` if installed, otherwise the `open.css` monospace stack.
  No font is vendored.
