---
layout: doc
title: $userData[]
translation_key: docs
category: "Entity Info"
function_name: userData
syntax: $userData[(userID);(field)]
description: "Reads a user from Discord: the whole object as JSON, or one field."
---

# $userData

Reads a user from Discord: the whole object as JSON, or one field. Bot Creator function, not in the official BDFD wiki.

## Syntax

```
$userData[(userID);(field)]
```

## Parameters

| Parameter | Description |
|---|---|
| `userID` | Optional. The ID of the user. |
| `field` | Optional. The field to read, as a path (`owner_id`, `user.username`, `roles.0`; camelCase names work too). Empty: the whole object as JSON. |

## Return Value

- The object as JSON, or the requested field.

## Example

```bdfd
$userData[$authorID;username]
```
