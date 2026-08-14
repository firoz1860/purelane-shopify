# Build notes

## What's wrong with the original file, for production

- **No responsive images.** Every product is a hand-authored inline SVG
  silhouette with a fixed aspect-ratio. Real product photography needs a
  `srcset`/`sizes` pipeline (`snippets/responsive-image.liquid`) or every
  device downloads the same oversized image regardless of viewport.
- **Everything is hardcoded English copy and hardcoded prices**, including
  compare-at prices and "off%" calculations done by hand in the markup.
  None of it survives a price change without editing HTML.
- **A single fixed global `.scenes`/`.water` layer drives four sections'
  background color via scroll position and `data-scene` attributes.** This
  couples sections together at the DOM level — remove or reorder one
  `data-scene` zone in the theme editor and the color handoff breaks. Cut
  from this build's five required sections; each section instead owns its
  own background so the theme editor's add/remove/reorder guarantee holds.
- **No `prefers-reduced-motion` guard on the CSS animations themselves**
  (only the JS observers check it) — `@keyframes drift-a`, `shaft-sway`,
  `surface`, `marq`, `tick` all run unconditionally in CSS. Fixed via a
  blanket `@media (prefers-reduced-motion: reduce)` override in
  `critical.css` and per-section CSS.
- **Combo/bundle "kit" data has no natural home in Shopify's object model.**
  See `metafields/definitions.md` — solved with block settings for this
  homepage, flagged as needing a real bundle app or metaobject if reused
  elsewhere.
- **Review marquee duplicates content via a doubled DOM list with no
  `aria-hidden` on the copy**, so a screen reader reads every review twice.
  Fixed in `sections/reviews-rail.liquid` by rendering the duplicate pass
  inside `aria-hidden="true"`.
- **"Add to cart" buttons are inert** (no `type`, no handler). Wired to the
  real cart AJAX API in `assets/section-shop-grid.js`.

## What I changed in the code, and why

See the per-file header comments — every `assets/*.css`, `sections/*.liquid`,
and `snippets/*.liquid` file explains its own deviations from the source at
the top, rather than duplicating that explanation here. This file is the
index; the files are the source of truth.

## Edge cases covered

- Sold-out product → `.card.is-sold-out` state, disabled add-to-cart,
  overlay label (`snippets/product-card.liquid`, `purelane-component-card.css`).
- No image → `snippets/responsive-image.liquid` falls back to the leaf
  placeholder mark instead of a broken `<img>`.
- Very long title → `.is-long-title` clamps to 3 lines instead of breaking
  the card's fixed-height layout.

## What I'd do with more time

- Rebuild the header/nav and footer as real sections instead of relying on
  stock Dawn (currently the one explicit scope gap — see `layout/theme.liquid`).
- Move Google Fonts to Shopify-hosted fonts via `font_picker` +
  `settings.type_body_font | font_face`, wired through `critical.css` custom
  properties — `config/settings_schema.json` already has the picker, the
  `@font-face` plumbing isn't done.
- Snapshot/visual-regression testing (Percy or Chromatic) in CI, not just
  Lighthouse budgets — would catch the kind of pixel drift a linter can't.
- A real Shopify Bundles app integration to replace the block-settings
  stopgap for combos/bundles, so "Shop bundle" adds one real bundle SKU
  instead of N individual line items.
