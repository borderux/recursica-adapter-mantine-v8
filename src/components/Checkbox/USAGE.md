# Checkbox - Usage Guide

This document describes how to integrate and use the `Checkbox` component in your projects using `@recursica/adapter-mantine-v8`.

---

## 1. Import Reference

```tsx
import { Checkbox } from "@recursica/adapter-mantine-v8";
```

---

## 2. Basic Example

```tsx
import React from "react";
import { Checkbox } from "@recursica/adapter-mantine-v8";

export default function Demo() {
  return <Checkbox label="Accept terms and conditions" defaultChecked />;
}
```

---

## 3. Design System Integration

All Recursica components in the `@recursica/adapter-mantine-v8` package adhere strictly to design system spacing, scaling, and behavior patterns.

> [!IMPORTANT]
>
> - **Anti-override protection**: Rogues style injections (like inline `style` or arbitrary `className`) are automatically blocked by our prop layer unless `overStyled={true}` is explicitly provided.
> - **No Direct Layers**: Do not pass a `layer` prop to this component. To place it on a specific visual layer, wrap it in a `<Layer layer={0|1|2|3}>` component natively.
> - **Variables and Theming**: Styling is entirely determined by local CSS variables defined in `recursica_variables_scoped.css` and mapped in the component's CSS module.

---

## 4. Key Integration Features & Constraints

### Checkbox Alignment with Multi-line Labels

Checkbox visually aligns to the first line of a wrapping, multi-line label.

### Checkbox.Group

`Checkbox.Group` integrates with the same label, description, and error props as other Recursica form components.

The group owns the selection, as `Switch.Group` and `Radio.Group` do: pass `value`/`onChange` (or `defaultValue`) to the group and give each `Checkbox` a `value`. A grouped `Checkbox`'s own `checked`/`onChange` is ignored, so control it through the group, not per item. With neither `value` nor `defaultValue` the group starts with nothing selected.
