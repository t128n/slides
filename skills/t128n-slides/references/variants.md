# Slide Variants

Copy the matching `<section>` pattern into `<div class="slides">`.

## Cover & End

```html
<section>
  <h1 class="wordmark">
    <span class="sr-only">t128n</span>
    <svg viewBox="0 0 18 5" aria-hidden="true">
      <use href="#wordmark" width="18" height="5" />
    </svg>
  </h1>
  <h2>deck title</h2>
  <p class="muted">one-line subtitle.</p>
</section>
```

For the closing slide, add `<p class="kicker">end of file<span data-cursor></span></p>` above `.wordmark`.

## Claim (numbered rule or thesis)

Use `#g0`–`#g9` or `#g-gt` from the inlined SVG sprite:

```html
<section>
  <div class="claim">
    <div class="claim-mark">
      <svg viewBox="0 0 6 5" role="img" aria-label="01">
        <use href="#g0" width="3" height="5" />
        <use href="#g1" x="4" width="2" height="5" />
      </svg>
    </div>
    <div class="claim-copy">
      <h2>one idea per slide.</h2>
      <p class="muted">the next slide keeps the promise.</p>
    </div>
  </div>
</section>
```

## Full-page Diagram (`data-slide="full"`)

```html
<section data-slide="full">
  <h2>architecture</h2>
  <div class="pele">
    flowchart LR
      A[client] --> B[gateway]
      B --> C[service]
      B --> D[cache]
  </div>
</section>
```

Standard framed diagram (with `.note` caption below):

```html
<section>
  <h2>request flow</h2>
  <div class="pele">
    flowchart LR
      A[input] --> B[process] --> C[output]
  </div>
  <p class="note">captions belong to the argument.</p>
</section>
```

## Fact (`data-slide="fact"`)

```html
<section data-slide="fact">
  <p class="kicker">latency</p>
  <p class="fact-value">42ms</p>
  <p class="fact-label">p99 response time after removing the extra hop.</p>
  <p class="note">measured across 10k requests.</p>
</section>
```

## Quote (`data-slide="quote"`)

```html
<section data-slide="quote">
  <blockquote>
    <p>a short, direct quote that earns its own slide.</p>
  </blockquote>
  <cite>author · context</cite>
</section>
```

## Code (`data-slide="code"`) & Diff (`pre.diff`)

```html
<section data-slide="code">
  <h2>the handler</h2>
  <pre><code><span class="tok-com">// keep snippets under ten lines</span>
<span class="tok-key">export function</span> <span class="tok-fn">render</span>(slide) {
  <span class="tok-key">return</span> slide.<span class="tok-fn">trim</span>();
}</code></pre>
  <p class="note">what the snippet proves.</p>
</section>
```

Diff without blank lines between tags:

```html
<pre class="diff"><del>border-radius: 8px</del><ins>border-radius: 0</ins></pre>
```

## Split Columns & Panes (`[data-grid]`, `<article>`)

```html
<section>
  <h2>comparison</h2>
  <div data-grid="2">
    <article>
      <h3>before</h3>
      <p class="muted">manual setup.</p>
    </article>
    <article>
      <h3>after</h3>
      <p class="muted">single file, zero build.</p>
    </article>
  </div>
  <p class="note">takeaway line.</p>
</section>
```

- Other grid modes: `data-grid="3"`, `data-grid="4"`, `data-grid="sidebar"`.
- Status tags: `<div class="tags"><span class="tag" data-status="ok">done</span></div>` (`ok | warn | error | info`).
- Progressive reveal: add `class="fragment"` to list items or `.note`.
- Vertical stack: nest `<section>` elements inside a parent `<section>`.
