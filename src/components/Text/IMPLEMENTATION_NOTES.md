# Text – Implementation Notes

## `.root` `text-wrap: balance` (Matt Massey, 2026-08-28) — superseded 2026-12-03, see below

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

## No `text-wrap: balance` on Text (Zaira Velasquez, 2026-12-03)

**Decision:** Removed `.root` `text-wrap: balance` from Text; Heading keeps it. Text wraps like
the browser default.

**Implementation:** Balancing splits wrapped lines evenly within the element's width, so body text
in a wide container (e.g. a flex item next to a button) breaks early and leaves empty space on
every line. Headings are short, the case balancing was meant for, so the rule stays on Heading.
