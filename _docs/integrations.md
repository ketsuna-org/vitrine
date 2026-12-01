---
layout: doc
title: $integrations[]
translation_key: docs
category: "Entity Info"
function_name: integrations
syntax: $integrations[(guildID);(separator);(property)]
description: "Lists the integrations of the server (bots, Twitch, YouTube…)."
---

# $integrations

Lists the integrations of the server (bots, Twitch, YouTube…). Bot Creator function, not in the official BDFD wiki.

## Syntax

```
$integrations[(guildID);(separator);(property)]
```

## Parameters

| Parameter | Description |
|---|---|
| `guildID` | Optional. The ID of the server. Empty or absent: the current server. |
| `separator` | Optional. Text placed between two values, `, ` by default. |
| `property` | Optional. `id` (default), `name`, `type` or `json`. |

## Return Value

- One value per integration, joined by the separator.

## Example

```bdfd
$integrations[;\n;name]
```
