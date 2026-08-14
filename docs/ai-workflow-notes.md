# AI workflow notes

## What was delegated

- Line-by-line porting of visual CSS from the prototype into scoped,
  per-section stylesheets — mechanical, high-volume, low-judgment work
  well suited to an agent once the section boundaries were decided by hand.
- First-pass Liquid scaffolding for repetitive block/setting schemas
  (product pickers, text settings) once one section's schema shape was
  established as the pattern to repeat.

## Where it needed a human/stricter pass

- **Section boundaries and data modeling were not delegated.** Deciding
  that combos/bundles don't have a native Shopify object, and choosing
  block-settings over a premature metaobject, is a judgment call an agent
  will happily paper over by inventing a field that doesn't exist in
  Shopify's schema unless explicitly checked against real setting types.
- **Verify every schema `type` against the actual Shopify theme
  architecture reference before trusting it.** Setting types like
  `metaobject_list` and `product_list` are easy for a model to get right
  in shape but wrong in exact key name or version-gating; these need a
  check against current docs, not memory.
- **Copy content is not something to delegate wholesale.** An agent will
  confidently invent review quotes, badge text, or product descriptions
  that read fine but aren't real — everything here that reads as "content"
  rather than "markup" should be treated as a placeholder to swap for real
  merchant copy, not shipped as-is.

## What I'd systematize for twenty more of these

- A fixed checklist run against every generated section: sold-out state,
  no-image state, long-title state, empty-blocks state, reduced-motion,
  keyboard focus — run once per section rather than re-derived each time.
- A shared "extract critical CSS ranges from a prototype file" script
  instead of doing it by hand per assignment, since the underlying task
  (slice a single-file prototype into scoped section stylesheets) repeats
  across engagements with this shape.
