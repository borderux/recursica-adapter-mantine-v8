# Text - Usage Guide

This document describes how to integrate and use the `Text` component in your projects using `@recursica/adapter-mantine-v8`.

---

## 1. Import Reference

```tsx
import { Text } from "@recursica/adapter-mantine-v8";
```

---

## 2. Basic Example

```tsx
import React from "react";
import { Text } from "@recursica/adapter-mantine-v8";

export default function Demo() {
  return (
    <Text variant="body" color="default" emphasis="high">
      This is some styled body text.
    </Text>
  );
}
```

---

## 3. Semantic `color` and `emphasis`

`Text` exposes two Recursica-native, token-bound props (not Mantine's freeform `color`):

- **`color`** — semantic text color: `"default"` (the active layer's base text color), `"warning"`, `"alert"`, or `"success"`. Applied as a `data-color` attribute mapped to the layer's text-element tokens.
- **`emphasis`** — `"high"` (default, solid) or `"low"` (dimmed for secondary content). Applied as a `data-emphasis` attribute mapped to the theme's text-emphasis opacity tokens.

```tsx
<Text color="alert" emphasis="high">
  Something went wrong.
</Text>
<Text color="default" emphasis="low">
  Supporting caption text.
</Text>
```

---

## 4. Design System Integration

All Recursica components in the `@recursica/adapter-mantine-v8` package adhere strictly to design system spacing, scaling, and behavior patterns.

> [!IMPORTANT]
>
> - **Anti-override protection**: Rogues style injections (like inline `style` or arbitrary `className`) are automatically blocked by our prop layer unless `overStyled={true}` is explicitly provided.
> - **Allowed layout props**: `ta` (alignment), `w`, `miw` and `maw` (width and its bounds) apply without `overStyled`. `fw` (weight) stays blocked: weight comes from the typography token, and emphasis uses `<strong>` or `<em>`.
> - **No Direct Layers**: Do not pass a `layer` prop to this component. To place it on a specific visual layer, wrap it in a `<Layer layer={0|1|2|3}>` component natively.
> - **Variables and Theming**: Styling is entirely determined by local CSS variables defined in `recursica_variables_scoped.css` and mapped in the component's CSS module.
