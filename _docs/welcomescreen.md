---
layout: doc
title: $welcomeScreen[]
translation_key: docs
category: "Entity Info"
function_name: welcomeScreen
syntax: $welcomeScreen[(guildID);(field)]
description: "Reads the welcome screen of a community server."
---

# $welcomeScreen

Reads the welcome screen of a community server. Bot Creator function, not in the official BDFD wiki.

## Syntax

```
$welcomeScreen[(guildID);(field)]
```

## Parameters

| Parameter | Description |
|---|---|
| `guildID` | Optional. The ID of the server. Empty or absent: the current server. |
| `field` | Optional. `description`, `welcome_channels`, or any path. Empty: JSON. |

## Return Value

- The whole welcome screen as JSON, or the requested field.

## Example

```bdfd
$welcomeScreen[;description]
```
