---
layout: doc
title: $serverInvites[]
translation_key: docs
category: "Entity Info"
function_name: serverInvites
syntax: $serverInvites[(guildID);(separator);(property)]
description: "Lists the invitations of the server."
---

# $serverInvites

Lists the invitations of the server. Bot Creator function, not in the official BDFD wiki.

## Syntax

```
$serverInvites[(guildID);(separator);(property)]
```

## Parameters

| Parameter | Description |
|---|---|
| `guildID` | Optional. The ID of the server. Empty or absent: the current server. |
| `separator` | Optional. Text placed between two values, `, ` by default. |
| `property` | Optional. `code` (default), `uses`, `maxUses`, `inviterID`, `channelID` or `json`. |

## Return Value

- One value per invitation, joined by the separator.

## Example

```bdfd
$serverInvites[;\n;uses]
```
