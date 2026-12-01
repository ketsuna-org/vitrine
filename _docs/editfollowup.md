---
layout: doc
title: $editFollowUp[]
translation_key: docs
category: "Interactions"
function_name: editFollowUp
syntax: $editFollowUp[messageID;content]
description: "Edits the text of a message sent by `$followUp` (use `@original` for the first reply). Only works in an interaction."
---

# $editFollowUp

Edits the text of a message sent by `$followUp` (use `@original` for the first reply). Only works in an interaction. Bot Creator function, not in the official BDFD wiki.

## Syntax

```
$editFollowUp[messageID;content]
```

## Parameters

| Parameter | Description |
|---|---|
| `messageID` | **Required.** The message ID (from `$followUp[...;yes]`) or `@original`. |
| `content` | **Required.** The new text. |

## Return Value

- `true`.

## Example

```bdfd
$editFollowUp[$var[id];Done!]
```
