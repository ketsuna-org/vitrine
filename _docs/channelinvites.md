---
layout: doc
title: $channelInvites[]
translation_key: docs
category: "Entity Info"
function_name: channelInvites
syntax: $channelInvites[channelID;(separator);(property)]
description: "Lists the invitations of a channel."
---

# $channelInvites

Lists the invitations of a channel. Bot Creator function, not in the official BDFD wiki.

## Syntax

```
$channelInvites[channelID;(separator);(property)]
```

## Parameters

| Parameter | Description |
|---|---|
| `channelID` | **Required.** The ID of the channel. |
| `separator` | Optional. Text placed between two values, `, ` by default. |
| `property` | Optional. Same as `$serverInvites`. |

## Return Value

- One value per invitation, joined by the separator.

## Example

```bdfd
$channelInvites[$channelID;\n;code]
```
