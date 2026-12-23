---
"@recursica/adapter-mantine-v8": patch
---

Panel: width now comes from the panel's content, bounded by the Panel `min-width` and `max-width` tokens (and the viewport width). Panels no longer always open at `max-width`. Callers still can't set a width.
