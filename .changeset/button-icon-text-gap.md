---
"@recursica/adapter-mantine-v8": patch
---

Button: the `icon-text-gap` token now sets the space between the icon and the label. It was applied as a `gap` inside the icon's section, where it had no effect, so buttons always used Mantine's 10px.
