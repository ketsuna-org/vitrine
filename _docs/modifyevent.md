---
layout: doc
title: $modifyEvent[]
translation_key: docs
category: "Scheduled events"
function_name: modifyEvent
syntax: $modifyEvent[eventID;setting;value;(reason)]
description: "Another name of $editEvent: same arguments, same result."
---

# $modifyEvent

`$modifyEvent` is another name of `$editEvent[]`, added for scripts written for the BDFD announcement of 01/12/2026. It takes the same arguments and does the same thing; read the page of `$editEvent` for the details.

## Syntax

```
$modifyEvent[eventID;setting;value;(reason)]
```

## Example

```bdfd
$modifyEvent[eventID;setting;value;reason]
```
