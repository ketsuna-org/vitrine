---
layout: doc
title: $autoModExempt[]
translation_key: docs
category: "AutoMod"
function_name: autoModExempt
syntax: $autoModExempt[roles;(channels)]
description: "Sets the roles and channels that the AutoMod rule being built ignores."
---

# $autoModExempt

Sets the roles and channels that the AutoMod rule being built ignores. Bot Creator function, not in the official BDFD wiki.

## Syntax

```
$autoModExempt[roles;(channels)]
```

## Parameters

| Parameter | Description |
|---|---|
| `roles` | **Required.** Role IDs separated by commas. |
| `channels` | Optional. Channel IDs separated by commas. |

## Return Value

- Nothing.

## Example

```bdfd
$autoModExempt[123,456;789]
```
