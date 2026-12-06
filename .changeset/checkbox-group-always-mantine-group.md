---
"@recursica/adapter-mantine-v8": minor
---

`CheckboxGroup` now always renders Mantine's `Checkbox.Group`, like `SwitchGroup` and `RadioGroup`. Without `value` or `defaultValue` it used to fall back to a layout-only wrapper in which each `Checkbox` could be controlled with its own `checked`; that mode is gone. A grouped `Checkbox` is identified by `value` and its own `checked` is ignored, so control grouped checkboxes with the group's `value`/`onChange`. `TransferList` now controls its rows that way, with no visible change.
