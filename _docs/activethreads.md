---
layout: doc
title: $activeThreads[]
translation_key: docs
category: "Entity Info"
function_name: activeThreads
syntax: $activeThreads[(guildID);(separator);(property)]
description: "Lists the active threads of the server."
---

# $activeThreads

Lists the active threads of the server. Bot Creator function, not in the official BDFD wiki.

## Syntax

```
$activeThreads[(guildID);(separator);(property)]
```

## Parameters

| Parameter | Description |
|---|---|
| `guildID` | Optional. The ID of the server. Empty or absent: the current server. |
| `separator` | Optional. Text placed between two values, `, ` by default. |
| `property` | Optional. `id` (default), `name`, `parentID`, `ownerID`, `type` or `json`. |

## Return Value

- One value per thread, joined by the separator.

## Example

```bdfd
$activeThreads[;\n;name]
```
