# Heading – Implementation Notes

## Renamed from `Title` (Matt Massey, 2026-08-28)

**Decision:** Renamed the component from `Title` to `Heading` — designers refer to semantic tags
(`h1`-`h6`, `span`, `p`), and "Title" wasn't part of that vocabulary. `Heading` + `Text` are now
Recursica's common typography component names across all adapters. No behavior change.

## `.root` `text-wrap: balance` (Matt Massey, 2026-08-28)

**Decision:** Added `text-wrap: balance` via a new `Heading.module.css` `.root` class, merged onto
the typography class for every `order` (h1–h6), alongside the caller's own `className`.

**Implementation:** UX asked for more evenly balanced multi-line wrapping instead of a ragged last
line — headings are the primary intended use case for this property. Not a design token — it's a
layout algorithm choice, so it's hardcoded rather than pulled from `recursica_variables_scoped.css`.
Chromium/Firefox only balance up to ~6 lines, which comfortably covers heading text. No fallback
needed — browsers that don't support the value just ignore the declaration.

## Heading owns semantic `h1`-`h6` (Matt Massey, 2026-10-08)

**Decision:** `Heading` is the only component that renders semantic `<h1>`-`<h6>` elements. Each
`order` maps to a heading level that Recursica and Forge define and style
(`recursica_brand_typography_h{order}`).

**Implementation:** Heading's styles are fixed by the Recursica JSON/CSS. Do not add variants to
Heading. Any other kind of text belongs in `Text`.

## `ta`, `w`, `miw` and `maw` allowed without `overStyled` (Zaira Velasquez, 2026-12-04)

**Decision:** `ta`, `w`, `miw` and `maw` are no longer blocked: callers set alignment and width
bounds without `overStyled` (for example `miw={0}` so `truncate` works in a flex row). Padding,
height, weight (`fw`) and every other styling key stay blocked.

`fw` stays blocked because a type style's weight comes from its typography token
(`recursica-skill-typography-semantics`). Emphasis uses `<strong>` or `<em>`, and a weight the
theme lacks is reported as a missing type style to Forge, not set on the component.

**Implementation:** These props are un-blocked in the type through `RecursicaOverStyled`'s
`Allow` parameter and destructured before `filterStylingProps`, which would otherwise strip them,
then passed to Mantine.
