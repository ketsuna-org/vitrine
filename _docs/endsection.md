---
layout: doc
title: $endSection
translation_key: docs
category: "Components & Interactions"
function_name: endSection
syntax: $endSection
description: "Closes the open section (Components V2): the next text display is a sibling of the section instead of one more text inside it."
---

# $endSection

`$endSection` **closes the section** opened with `$addSection[]`. A section stays open until a separator, a select menu, a container or another section; a text display written after it would join the section (a section holds 1 to 3 texts). With `$endSection`, the next text display stands on its own.

## Syntax

```text
$endSection
```

## Return value

Returns an empty string. It adds no component.

## Examples

```bdfd
$addContainer[;#5865F2]
$addSection[]
$addTextDisplay[**Setting**⏎-# Current value]
$addSectionButton[edit;Edit;secondary]
$endSection
$addTextDisplay[-# Page 1 / 2]
```

## Notes

See also `$addSection[]`, `$addSectionButton[]`.
