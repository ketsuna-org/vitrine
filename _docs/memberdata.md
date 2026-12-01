---
layout: doc
title: $memberData[]
translation_key: docs
category: "Entity Info"
function_name: memberData
syntax: $memberData[(userID);(field);(guildID)]
description: "Reads a member from Discord: the whole object as JSON, or one field."
---

# $memberData

Reads a member from Discord: the whole object as JSON, or one field. Bot Creator function, not in the official BDFD wiki.

## Syntax

```
$memberData[(userID);(field);(guildID)]
```

## Parameters

| Parameter | Description |
|---|---|
| `userID` | Optional. The ID of the user. |
| `field` | Optional. The field to read, as a path (`owner_id`, `user.username`, `roles.0`; camelCase names work too). Empty: the whole object as JSON. |
| `guildID` | Optional. The ID of the server. Empty or absent: the current server. |

## Return Value

- The object as JSON, or the requested field.

## Example

```bdfd
$memberData[$authorID;nick]
```
