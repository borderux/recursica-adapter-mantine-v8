---
"@recursica/adapter-mantine-v8": minor
---

Form controls no longer reserve a bottom margin. A field is now spaced only when another field sits directly above it, using that field's `top-bottom-margin` token, so a field on its own or in a row beside a badge or button lines up with them. The last field in a form no longer adds space below itself.
