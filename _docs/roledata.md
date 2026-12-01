---
layout: doc
title: $roleData[]
translation_key: docs
category: "Entity Info"
function_name: roleData
syntax: $roleData[roleID;(field);(guildID)]
description: "Reads a role from Discord: the whole object as JSON, or one field."
---

# $roleData

Reads a role from Discord: the whole object as JSON, or one field. Bot Creator function, not in the official BDFD wiki.

## Syntax

```
$roleData[roleID;(field);(guildID)]
```

## Parameters

| Parameter | Description |
|---|---|
| `roleID` | **Required.** The ID of the role. |
| `field` | Optional. The field to read, as a path (`owner_id`, `user.username`, `roles.0`; camelCase names work too). Empty: the whole object as JSON. |
| `guildID` | Optional. The ID of the server. Empty or absent: the current server. |

## Return Value

- The object as JSON, or the requested field.

## Example

```bdfd
$roleData[123456789;name]
```
