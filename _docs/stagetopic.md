---
layout: doc
title: $stageTopic[]
translation_key: docs
category: "Moderation"
function_name: stageTopic
syntax: $stageTopic[channelID;(topic)]
description: "Reads the topic of a stage, or changes it when a new topic is given."
---

# $stageTopic

Reads the topic of a stage, or changes it when a new topic is given. Bot Creator function, not in the official BDFD wiki.

## Syntax

```
$stageTopic[channelID;(topic)]
```

## Parameters

| Parameter | Description |
|---|---|
| `channelID` | **Required.** The ID of the channel. |
| `topic` | Optional. The new topic. |

## Return Value

- The current topic when no topic is given, nothing otherwise.

## Example

```bdfd
$stageTopic[$channelID;Q&A]
```
