---
layout: doc
title: $joinThread[]
translation_key: docs
category: "Moderation"
function_name: joinThread
syntax: $joinThread[threadID]
description: "Makes the bot join a thread."
---

# $joinThread

Makes the bot join a thread. Bot Creator function, not in the official BDFD wiki.

## Syntax

```
$joinThread[threadID]
```

## Parameters

| Parameter | Description |
|---|---|
| `threadID` | **Required.** The ID of the thread. |

## Return Value

- Nothing.

## Example

```bdfd
$joinThread[$channelID]
```
