# Pagination Implementation Notes

## Architecture: Recursica Buttons driven by the manifest

Forge's `ui-kit.components.pagination` defines its page and navigation controls as `Button`
variants (`active-pages`, `inactive-pages`, `navigation-controls`, each with a `selected-variants`
style and size). Pagination therefore renders Recursica `Button`s with those props and does no
button styling of its own: radius, padding, colors, hover and disabled all come from `Button`.

- `Pagination` reads the selected `style` and `size` per role from the manifest with
  `useRecursicaManifest()` (`adapter-common`), provided by `RecursicaThemeProvider`'s `manifest`
  prop. It throws if there is no manifest or if a role has no `selected-variants`. The values are
  passed to `Button` as is, with no validation and no fallbacks.
- `content` (`label`, `icon-label`, `icon-only`) is not read: `Button` derives it from its own
  children and icon. Page numbers are passed as the `icon`, not as children, so page buttons are
  `icon-only` (the icon-only min-width and radius, a circle in Forge) rather than `label` (the label
  min-width, a wide pill). This matches Forge's preview, which renders the number as the Button's icon.
  `getItemProps(page).children` replaces the number in the same icon slot. The icon slot is a fixed
  icon-sized square, so `Pagination.module.css` lets it widen (never below the icon size) when it holds a
  page number: multi-digit pages grow the button past its icon-only min-width instead of spilling out of
  the slot or being clipped by the Button's `overflow: hidden`. Single digits keep the circle. The navigation buttons are
  `icon-only` too (`icon-label` with `withLabels`).

## Why not Mantine's `Pagination.Control`

Mantine's `Pagination.Control` is not polymorphic, so it can't render our `Button`. The component is
built on `usePagination` from `@mantine/hooks` instead (page state, ranges, siblings/boundaries),
with its own context shared by `Pagination.Root`, `Items`, `Control`, `Dots`, `Next`, `Previous`,
`First` and `Last`. Page buttons set `aria-current="page"` on the active page, and the navigation
buttons have fixed `aria-label`s.

## Labels

`withLabels` adds a text label to each navigation button. `Previous`/`First` put the icon first
(`Button`'s `icon`); `Next`/`Last` put it after the label (`rightSection`, sized by the Button's
stable `button_properties_icon` name, which the enclosing Button root resolves).

## Styling

`Pagination.module.css` only lays out the row (`item-gap`) and styles the dots (`dots-color`).

- Page and navigation controls are Recursica `Button`s, which already set `data-recursica="button"` and
  every axis attribute (`styles`, `sizes`, `content`, `disabled`), so no per-control wiring is needed here
  (`getItemProps`/`getControlProps` stay pass-throughs).
- The dots are not buttons, but match the page buttons' height. They carry
  `data-recursica="button"` with the `inactive-pages` style and size and `content="icon-only"` (a compact glyph
  like the icon-only navigation buttons, 32px wide as in the goldens), and read only `button_properties_height`, `button_properties_min-width`
  and `button_properties_icon`. The default glyph is `PaginationIcon type="dots"` (an SVG centred in its box, sized by
  `button_properties_icon`), not a text ellipsis, which sat on the text baseline below the middle of the page buttons.
  Colours, padding and the other Button names that attribute set also defines are unused. Not disabled-aware
  (nothing to disable). The pagination contract has no sizing names of its own (only `item-gap`, `dots-color`).

- The root is a `<nav aria-label="Pagination">` landmark, and each page button has `aria-label="Page N"`
  (`Previous page`, `Next page`, etc. for the navigation buttons). Both can be overridden by props.
