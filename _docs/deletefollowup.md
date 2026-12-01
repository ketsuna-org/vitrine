---
layout: doc
title: $deleteFollowUp[]
translation_key: docs
category: "Interactions"
function_name: deleteFollowUp
syntax: $deleteFollowUp[messageID]
description: "Deletes a message sent by `$followUp` (or `@original`). Only works in an interaction."
---

# $deleteFollowUp

Deletes a message sent by `$followUp` (or `@original`). Only works in an interaction. Bot Creator function, not in the official BDFD wiki.

## Syntax

```
$deleteFollowUp[messageID]
```

## Parameters

| Parameter | Description |
|---|---|
| `messageID` | **Required.** The message ID or `@original`. |

## Return Value

- Nothing.

## Example

```bdfd
$deleteFollowUp[$var[id]]
```
