# Toast - Usage Guide

This document describes how to integrate and use the `Toast` component in your projects using `@recursica/adapter-mantine-v8`.

---

## 1. Import Reference

```tsx
import { Toast } from "@recursica/adapter-mantine-v8";
```

---

## 2. Basic Example

```tsx
import React from "react";
import { Toast } from "@recursica/adapter-mantine-v8";

export default function Demo() {
  return (
    <Toast
      title="Success"
      message="Your action completed successfully"
      variant="success"
    />
  );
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

`Toast` can be used directly for a static or inline message, or wired up to `@mantine/notifications` for dynamic popups. The `variant` prop (`"default" | "error" | "success"`) controls the toast's color treatment.

The `loading` state is not supported. If a loading toast is needed, pass a `<Loader />` component into the `icon` slot instead.

### Action slot

Pass a node to `action` to put a control, usually a small button, beside the message. The layout is `[icon] message [action] [close]`, with the Toast's `spacing` token between items.

```tsx
<Toast
  variant="default"
  action={
    <Button variant="text" size="small" onClick={upgrade}>
      Upgrade
    </Button>
  }
>
  A new version is available.
</Toast>
```

The action's container takes the Toast's `button` color, so plain text and icons inside it pick that up. A Recursica `Button` keeps its own variant colors. The action is centered on the whole toast, level with the close button, beside both the title and the message. Toasts without `action` render as before.
