---
layout: doc
title: $setVoiceStatus[]
translation_key: docs
category: "Moderation"
function_name: setVoiceStatus
syntax: $setVoiceStatus[channelID;(status)]
description: "Sets the status text shown under a voice channel name. An empty status clears it."
---

# $setVoiceStatus

Sets the status text shown under a voice channel name. An empty status clears it. Bot Creator function, not in the official BDFD wiki.

## Syntax

```
$setVoiceStatus[channelID;(status)]
```

## Parameters

| Parameter | Description |
|---|---|
| `channelID` | **Required.** The ID of the channel. |
| `status` | Optional. 500 characters at most. |

## Return Value

- Nothing.

## Example

```bdfd
$setVoiceStatus[$channelID;Playing chess]
```
