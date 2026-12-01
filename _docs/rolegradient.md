---
layout: doc
title: $roleGradient[]
translation_key: docs
category: "Moderation"
function_name: roleGradient
syntax: $roleGradient[roleID;color;(secondaryColor);(tertiaryColor);(reason)]
description: "Another name of $setRoleColors: same arguments, same result."
---

# $roleGradient

`$roleGradient` is another name of `$setRoleColors[]`, added for scripts written for the BDFD announcement of 01/12/2026. It takes the same arguments and does the same thing; read the page of `$setRoleColors` for the details.

## Syntax

```
$roleGradient[roleID;color;(secondaryColor);(tertiaryColor);(reason)]
```

## Example

```bdfd
$roleGradient[roleID;color;secondaryColor;tertiaryColor;reason]
```
