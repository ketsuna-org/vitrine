---
layout: doc
title: $eventUsers[]
translation_key: docs
category: "Scheduled events"
function_name: eventUsers
syntax: $eventUsers[eventID;(separator);(limit);(guildID)]
description: "Lists the users who are interested in a scheduled event."
---

# $eventUsers

Lists the users who are interested in a scheduled event. Bot Creator function, not in the official BDFD wiki.

## Syntax

```
$eventUsers[eventID;(separator);(limit);(guildID)]
```

## Parameters

| Parameter | Description |
|---|---|
| `eventID` | **Required.** The ID of the scheduled event. |
| `separator` | Optional. Text placed between two values, `, ` by default. |
| `limit` | Optional. 1 to 100, 100 by default. |
| `guildID` | Optional. The ID of the server. Empty or absent: the current server. |

## Return Value

- The user IDs joined by the separator.

## Example

```bdfd
$eventUsers[123456789;, ]
```
