# Text – Implementation Notes

## `.root` `text-wrap: balance` (Matt Massey, 2026-08-28)

**Decision:** Added `text-wrap: balance` via a new `Text.module.css` `.root` class, merged onto the
typography class alongside the caller's own `className`.

**Implementation:** UX asked for more evenly balanced multi-line wrapping instead of a ragged last
line. Not a design token — it's a layout algorithm choice, so it's hardcoded rather than pulled
from `recursica_variables_scoped.css`. Chromium/Firefox only balance up to ~6 lines; longer
paragraphs silently fall back to normal wrapping past that point. No fallback needed — browsers
that don't support the value just ignore the declaration.

## Text must never render `h1`-`h6` (Matt Massey, 2026-10-08)

**Decision:** `Text` must never render an `<h1>`-`<h6>` element. It is not allowed. Semantic
headings use `Heading`.

**Implementation:** `Text` covers every other kind of text in the system (body, labels, captions,
etc.). Its variants can extend what the Recursica JSON and CSS define, so a variant need not
exist in the Recursica tokens. Heading levels are the one thing `Text` can't be: they have a
fixed definition and styling from Recursica and Forge, owned by `Heading`.

## `fw`, `ta`, `w`, `miw` and `maw` allowed without `overStyled` (Zaira Velasquez, 2026-12-03)

**Decision:** `fw`, `ta`, `w`, `miw` and `maw` are no longer blocked: callers set weight, alignment
and width bounds without `overStyled` (for example `miw={0}` so `truncate` works in a flex row).
Padding, height and every other styling key stay blocked.

**Implementation:** These props are un-blocked in the type through `RecursicaOverStyled`'s
`Allow` parameter and destructured before `filterStylingProps`, which would otherwise strip them,
then passed to Mantine.
