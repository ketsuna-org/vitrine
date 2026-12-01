---
layout: doc
title: $leaveThread[]
translation_key: docs
category: "Moderation"
function_name: leaveThread
syntax: $leaveThread[threadID]
description: "Makes the bot leave a thread."
---

# $leaveThread

Makes the bot leave a thread. Bot Creator function, not in the official BDFD wiki.

## Syntax

```
$leaveThread[threadID]
```

## Parameters

| Parameter | Description |
|---|---|
| `threadID` | **Required.** The ID of the thread. |

## Return Value

- Nothing.

## Example

```bdfd
$leaveThread[$channelID]
```
