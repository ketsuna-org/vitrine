---
layout: doc
title: $stickerData[]
translation_key: docs
category: "Entity Info"
function_name: stickerData
syntax: $stickerData[stickerID;(field)]
description: "Reads a sticker from Discord: the whole object as JSON, or one field."
---

# $stickerData

Reads a sticker from Discord: the whole object as JSON, or one field. Bot Creator function, not in the official BDFD wiki.

## Syntax

```
$stickerData[stickerID;(field)]
```

## Parameters

| Parameter | Description |
|---|---|
| `stickerID` | **Required.** The ID of the sticker. |
| `field` | Optional. The field to read, as a path (`owner_id`, `user.username`, `roles.0`; camelCase names work too). Empty: the whole object as JSON. |

## Return Value

- The object as JSON, or the requested field.

## Example

```bdfd
$stickerData[123456789;name]
```
