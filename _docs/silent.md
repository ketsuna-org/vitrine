---
layout: doc
title: $silent[]
translation_key: docs
category: "Responses"
function_name: silent
syntax: $silent
description: "Sends the response without a push notification or sound."
---
# $silent — Silent response

## Syntax

```
$silent
```

## Behavior

Marks the response of the command as silent: the message is delivered with Discord's `SUPPRESS_NOTIFICATIONS` flag, so members are not notified by it. Place it anywhere in the script; it takes no argument and returns an empty string.

## Parameters

None.

## Return Value

An empty string.

## Example

```bdfd
$silent
$description[This message does not ping or notify anyone.]
```
