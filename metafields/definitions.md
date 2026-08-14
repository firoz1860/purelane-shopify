# Metafield & metaobject definitions

This theme doesn't store field definitions as code — Shopify metafield/
metaobject definitions live in Admin, not in the theme repo. This file is
the documentation trail the assignment asks for: every custom field this
build depends on, why it exists, and which file reads it.

## Product metafields

| Namespace.key | Type | Used by | Why it exists |
|---|---|---|---|
| `custom.badge` | Single line text | `snippets/product-card.liquid` | Native Shopify has no "badge" field. Lets a merchant set "Best seller" / "New" / "Top rated" per product without editing a block for every card. |
| `reviews.rating` | Rating | `snippets/product-card.liquid` | Star rating shown on shop-grid cards. If a reviews app is installed, point this at that app's metafield instead — the field contract (`.value.rating`) is the same shape most review apps already write to. |
| `reviews.rating_count` | Number | `snippets/product-card.liquid` | Review count next to the star rating. |

## Metaobjects

### `purelane_review`

Backs the reviews rail (`sections/reviews-rail.liquid`). Fields:

| Field | Type | Notes |
|---|---|---|
| `rating` | Number (integer) | 1–5. Drives the filled-star count. |
| `title` | Single line text | Review headline, e.g. "Works like a charm". |
| `quote` | Multi line text | Review body. |
| `author` | Single line text | First name or "Verified buyer". |
| `product_label` | Single line text | e.g. "Laundry detergent" — the category label, not a product reference, since a review often speaks to a category rather than one SKU. |

Chosen as a metaobject rather than a metafield list on a single "reviews"
object because merchants add/reorder/remove individual reviews far more
often than they'd edit a bulk JSON blob, and the metaobject entry UI in
Admin gives them that without touching the theme.

## What's deliberately NOT a metafield: combo/bundle pricing

Best-selling combos and bundle tiers store their data as **section block
settings** (`sections/combos.liquid`, `sections/bundles.liquid`), not
metafields or metaobjects. Reasoning: this data is presentation-and-pricing
config specific to *this homepage*, not a durable property of a product
that should travel with it across the catalog. If a second landing page
needs the same combos, that's the point at which this should move to a
metaobject — noted as a "with more time" item in `docs/build-notes.md`
rather than over-engineered for a single homepage.
