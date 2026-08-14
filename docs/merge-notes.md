# Merge notes — Dawn base + Purelane sections

This session took the standalone `purelane-theme.zip` (five sections +
supporting assets, not a full theme by itself — it assumes Dawn's
header/footer/cart/product templates exist) and merged it onto a real,
unmodified clone of `Shopify/dawn` so it's an actual installable theme.

## What the merge did

1. Cloned `Shopify/dawn` fresh (stock, no premium theme, per the brief).
2. Copied across, unchanged: all 5 `sections/*.liquid`, `snippets/*.liquid`,
   the Purelane `assets/*.css` and `assets/*.js`, `docs/`,
   `metafields/definitions.md`, `.github/`, `.theme-check.yml`,
   `.editorconfig`, `templates/index.json`, `layout/theme.liquid`.
3. **Renamed** `assets/component-card.css` → `assets/purelane-component-card.css`
   (and fixed its 3 references) — Dawn already ships its own
   `component-card.css` used by stock collection/search product cards;
   keeping the original name would have silently overwritten it.
4. **Deep-merged**, rather than overwrote:
   - `locales/en.default.json` — Dawn's ~1,700 stock translation keys
     (used by header, cart, search, footer, etc.) plus Purelane's new
     `sections.hero`, `sections.shop_grid`, `sections.combos`,
     `sections.bundles`, `sections.reviews` keys.
   - `config/settings_schema.json` — Dawn's 20+ stock setting groups
     (colors, typography, cards, buttons, cart, etc. — all still driving
     the stock header/footer/product templates) plus Purelane's `Colors`
     and `Typography` groups appended at the end. `theme_info.theme_name`
     renamed to "Purelane (Dawn-based)".
   - `.gitignore` — Dawn's OS-file ignores plus Purelane's tooling/env
     ignores, deduplicated.
5. Ran the **real** `shopify theme check` (not a hand-rolled linter) —
   167 files, went from 1 config error + 7 warnings → **0 errors, 6
   warnings**. Fixed two genuine `UnusedAssign` issues along the way
   (`sections/hero.liquid`, `snippets/product-card.liquid`); the 3
   remaining `RemoteAsset` warnings are the Google Fonts `<link>` tags,
   a documented, intentional tradeoff (see `docs/build-notes.md` and
   `layout/theme.liquid`'s inline comment on it). The other 2 warnings
   pre-date this work — they're in Dawn's own `main-product.liquid` /
   `main-search.liquid`.
6. Rebuilt git history as separate, reviewable commits (vendor Dawn →
   settings/locale → shared snippets → one commit per section → wiring →
   CI → docs) instead of one large commit.

## What's still required from you (needs your accounts — can't be done here)

- **Push to GitHub**: `git remote add origin <your-empty-repo-url> && git push -u origin master`
- **Dev store**: create a free Shopify Partner account + development
  store, install this theme (`shopify theme push` from inside
  `purelane-final/`), seed 8+ products (incl. one sold out, one with no
  image, one with a very long title — the theme has explicit handling
  for all three, see `docs/build-notes.md`).
- **CI secrets**: `.github/workflows/deploy-preview.yml` and
  `lighthouse-ci.yml` need `SHOPIFY_CLI_THEME_TOKEN` and
  `SHOPIFY_DEV_STORE` repo secrets to actually run.
- **Pixel check against `purelane-homepage.html`** at 375px and up — I
  validated structure/lint/data-wiring, not visual pixel-parity, since
  that needs a live theme preview in a browser.
