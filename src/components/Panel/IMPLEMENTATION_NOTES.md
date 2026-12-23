# Panel – Implementation Notes

Decisions and design tweaks strictly tailored for the UI Kit's Panel wrapped against `@mantine/core`. This is a living document that tracks _why_ specific logic decisions exist.

---

## 1. Mapping to Mantine Drawer

**Decision:** Panel maps to Mantine's `Drawer` component, not `Paper` or `Card`.

**Implementation:** Per the Recursica design system specification, "Panels slide in or expand from the edge of the screen to reveal additional content or functionality." This is the exact behavior of Mantine's `Drawer` component, which provides:

- Slide-in animation from any screen edge
- Overlay/backdrop
- Portal rendering
- Focus trapping
- Scroll locking
- Close button and title in header

Paper and Card are static containers; Drawer is an overlay that matches Panel's defined behavior.

---

## 2. Token Namespace: `panel`

**Decision:** The CSS module exclusively uses variables from the `--recursica_ui-kit_components_panel_*` namespace.

**Implementation:** The Recursica token system defines the `panel` namespace covering:

- Geometry: border-radius, border-size, min-width (200px), max-width (960px)
- Content padding: content-horizontal-padding (xl), content-vertical-padding (lg)
- Header/Footer padding: header-footer-horizontal-padding (xl), header-footer-vertical-padding (md)
- Spacing: header-close-gap (md), footer-button-gap (md)
- Divider: divider-size (1px), divider-color
- Elevation: elevation-3
- Colors (layer-aware): background, border-color, content, divider-color, header-footer-background, title
- Non-CSS: header-style ("h3") — see §7

No tokens from other component namespaces are referenced.

---

## 3. ClassNames Mapping to Drawer

**Decision:** Panel maps CSS module classes to Mantine Drawer's stylesNames.

**Implementation:** The Drawer stylesNames used are:

- `content` — Outer container (background, border, elevation)
- `header` — Title bar with close button (padding, divider, gap)
- `title` — Title text color
- `body` — Scrollable content area (padding)

Other stylesNames (`overlay`, `root`, `inner`, `close`) are left to Mantine defaults.

---

## 4. Default Placement Override

**Decision:** Use `placement` instead of `position` for configuring slide-out direction, and default it to `"right"`.

**Implementation:** The prop was renamed from `position` to `placement` to prevent collision with the CSS `position` keyword, which is strictly blocked by the styling gatekeeper (`BLOCKED_STYLING_KEYS`). This allows configuring the drawer direction natively while maintaining strict design-system boundaries. The `placement="right"` default is mapped internally to Mantine Drawer's `position` prop before any other sanitized props are applied. Right-side panels are the most common pattern for supplementary content, settings, and detail views.

---

## 5. Custom Panel.Footer

**Decision:** A custom `Panel.Footer` sub-component is provided. Mantine's Drawer does not have a native footer.

**Implementation:** `Panel.Footer` is a `<div>` with inline styles referencing Recursica CSS variables for:

- `header-footer-background` and `header-footer-padding` tokens
- Top divider using `divider-size` and `divider-color`
- `footer-button-gap` for action button spacing
- `margin-top: auto` to push the footer to the bottom

Inline styles are used instead of a CSS module class because the footer is rendered inside the Drawer's `<body>` element, and the CSS variables are applied to the body's parent container. The inline styles ensure the footer correctly references the panel tokens regardless of DOM position.

---

## 6. Hardcoded Values

### `border-style: solid` (CSS module, `.content`)

Mantine's Drawer content does not set `border-style` natively. Without this, the border-width and border-color tokens have no visible effect. Same pattern as Card, Menu, HoverCard, Tooltip.

---

## 7. `header-style` Typography Utility Class

**Decision:** The `header-style` token exports as the string `"h3"`, so we use the generated global utility class `.recursica_brand_typography_h3`.

**Implementation:** The PostCSS compiler generates `.recursica_brand_typography_<typeName>` classes at the bottom of the scoped variables file to apply full typography definitions without assigning variables inline. We apply this to the `.title` class via `composes: recursica_brand_typography_h3 from global;`.

---

## 8. Panel Types: Standard vs Scrollable

**Decision:** Both standard and scrollable types are supported natively.

**Implementation:** Per the Recursica specification:

- **Standard** — All content visible without scrolling. The default behavior when content fits.
- **Scrollable** — Internal scrollbar enabled when content exceeds the panel height. Header and footer CTAs remain pinned.

Mantine's Drawer handles this automatically — the `body` section scrolls when content overflows, while the `header` remains fixed. The `Panel.Footer` uses `margin-top: auto` to stay at the bottom.

---

## `.titleTruncate` descender clipping (Matt Massey, 2026-08-28)

`.titleTruncate` used plain `overflow: hidden` to make `text-overflow: ellipsis` work, which also
clips descenders (e.g. the "g" in a long title) whenever `text_line-height` is tighter than the
font's natural ascent+descent. Switched to `overflow: clip; overflow-clip-margin: 0.35em;` — same
truncation, but ink can bleed slightly past the line box before it's actually clipped.
Project-wide fix; see Chip's `IMPLEMENTATION_NOTES.md` for the original discovery.

---

## 9. Placement-aware border radius (Matt Massey, 2026-10-05)

**Decision:** The `border-radius` token is applied only to the corners on the edge that faces the page, not all four.

**Implementation:** A panel with `placement="right"` (the default) rounds its upper-left and lower-left corners only; its right corners are square against the screen edge. A panel with `placement="left"` rounds its upper-right and lower-right corners only. `Panel.tsx` adds `.contentRight` / `.contentLeft` to the `content` class, and those zero the two outer corners. `top` and `bottom` placements are unchanged (all four corners rounded).

---

## 10. Always non-modal (Matt Massey, 2026-10-08)

**Decision:** Panel is never modal, and there are no props to change that.

**Implementation:** The house rule is that the page behind a panel stays usable. `Panel.tsx` composes `Drawer.Root` without a `Drawer.Overlay` and always passes `trapFocus={false}`, `lockScroll={false}`, `returnFocus`, `closeOnEscape={false}` and `closeOnClickOutside={false}` to Mantine's Drawer, after the caller's props, and omits those keys from `RecursicaPanelProps`. Escape closes the panel when it is the topmost overlay (§12); clicking the page behind never does. Every adapter must match: no overlay, no focus trap, no scroll lock, no `aria-modal`, no `aria-hidden` on the rest of the page.

---

## 11. Required header with an always-present Close button (Matt Massey, 2026-10-16)

**Decision:** Every Panel has a header with a required `title` and a Close button wired to a required `onClose`. The footer is optional.

**Implementation:** The contract lives in `RecursicaPanelProps` in `@recursica/adapter-common`. `Panel.tsx` composes `Drawer.Root` > `Drawer.Content` > (`Drawer.Header` > `Drawer.Title` + `Drawer.CloseButton`) + `Drawer.Body`, so the header cannot be omitted. The Close button gets `aria-label="Close"` unless `closeButtonAriaLabel` is passed. `title`, `withCloseButton` and `closeButtonProps` are omitted from the Mantine props type. The `.close` class matches Button's text-variant, icon-only, small-size treatment (same as Modal), so the Close button looks like a Recursica icon-only Button. A `header` prop replaces the whole default header; it is discouraged in its JSDoc because nothing then guarantees a title or Close button.

---

## 12. Scoped CSS contract (2026-10-26)

Panel has no `data-recursica` contract of its own: the export defines `--recursica_ui-kit_components_panel_properties_*` directly in the theme and layer blocks, so `.content`, `.header`, `.title`, `.body` and `.footer` read them with no attributes. The close button borrows the Button contract: `PanelCloseButton` (also used by the default header) sets `data-recursica="button"`, `data-recursica-styles="text"`, `data-recursica-sizes="small"` and `data-recursica-content="icon-only"` (never disabled), and `.close` reads only `--recursica_ui-kit_components_button_properties_*`. No `_variants_` names remain.

**Layer:** Panel is layer-0 by design (the export defines only `layer-0`; backgrounds already point at layer-1's surface). Portaled content resolves under the root layer, so `data-recursica-theme` stays on `<html>` (`ColorSchemeWrapper`); with no `data-recursica-layer` set, layer 0 applies.

---

## 12. Only the topmost overlay handles Escape; no `aria-modal` (2026-11-13)

**Problem:** Mantine's Modal and Drawer each listen for Escape on `window` (capture phase), so with a Modal open over a Panel, one Escape closed both. Mantine's Drawer content also hardcodes `role="dialog"` and `aria-modal="true"` after spreading props, so screen readers treated the page behind the non-modal Panel as inert.

**Implementation:** Panel and Modal pass `closeOnEscape={false}` to Mantine and call `useTopmostEscape` (`src/utils/useTopmostEscape.ts`). It keeps open Panels and Modals in opening order and closes only the last one. It ignores an Escape that was already `preventDefault`ed or whose target has `data-mantine-stop-propagation="true"` (Mantine sets this on an open Combobox target and on Menu items). A topmost Modal with `closeOnEscape={false}` still swallows the Escape. Panel removes `aria-modal` with a callback ref on `Drawer.Content`; `role="dialog"` stays, since a non-modal dialog named by its title is valid ARIA. Covered by `src/components/Modal/Overlay.escape.dom.test.tsx` (`npm run test:dom`).

---

## 13. Content-sized width, bounded by the min-width and max-width tokens (2026-12-23)

**History:** Until 2026-10-06 the panel used Mantine's default drawer size (440px). That change set `size` to the `max-width` token so the token visibly changed the panel, but then every panel opened at its maximum (960px), and `min-width` never applied (#101). #100 proposed a caller `width` prop instead; it was not adopted.

**Decision:** The panel's content sets its width. The `min-width` token and `min(max-width, 100vw)` bound it; neither sets it. Callers cannot set a width or size: `size` and `style` are omitted from the props type, and `size` is set after the props spread. The ui-kit has no Panel `width` token, and min/max tokens only mean something if something other than a fixed value sets the width. Don't set `size` to either token again.

**Implementation:** `Panel.tsx` passes `size="auto"`. Mantine has no `auto` drawer size, so `getSize` turns it into `var(--drawer-size-auto)`; `.root` defines `--drawer-size-auto: auto`, which gives `.content` `flex: 0 0 auto`. The variable must be on the root, because `var()` inside `--drawer-size` resolves where Mantine declares it (the root's inline style). Text that does not wrap, such as a long title, pushes the panel to `max-width`, where the title truncates.
