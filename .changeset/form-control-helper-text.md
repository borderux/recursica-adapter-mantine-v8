---
"@recursica/adapter-mantine-v8": patch
---

`helperText` now works as the documented fallback for `assistiveText` on form controls built on `FormControlWrapper` (such as `TransferList`). It used to be passed to the DOM as an unknown attribute, which made React warn, and was never shown.
