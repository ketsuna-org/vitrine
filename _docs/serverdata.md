---
layout: doc
title: $serverData[]
translation_key: docs
category: "Entity Info"
function_name: serverData
syntax: $serverData[(guildID);(field)]
description: "Reads a server from Discord: the whole object as JSON, or one field."
---

# $serverData

Reads a server from Discord: the whole object as JSON, or one field. Bot Creator function, not in the official BDFD wiki.

## Syntax

```
$serverData[(guildID);(field)]
```

## Parameters

| Parameter | Description |
|---|---|
| `guildID` | Optional. The ID of the server. Empty or absent: the current server. |
| `field` | Optional. The field to read, as a path (`owner_id`, `user.username`, `roles.0`; camelCase names work too). Empty: the whole object as JSON. |

## Return Value

- The object as JSON, or the requested field.

## Example

```bdfd
$serverData[;name]
```
