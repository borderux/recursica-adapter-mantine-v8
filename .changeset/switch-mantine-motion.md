---
"@recursica/adapter-mantine-v8": patch
---

Switch leaves motion to Mantine: the thumb slides again instead of jumping, since the track and thumb no longer replace Mantine's transitions, and the thumb icons swap on check without the adapter's own fade-and-scale animation. The unchecked (X) icon now follows `thumb-icon-size` like the check icon, instead of Mantine's 70% default.
