---
layout: doc
title: $addAutoModAction[]
translation_key: docs
category: "AutoMod"
function_name: addAutoModAction
syntax: $addAutoModAction[type;(channelID);(duration);(message)]
description: "Another name of $setAutomodAction: same arguments, same result."
---

# $addAutoModAction

`$addAutoModAction` is another name of `$setAutomodAction[]`, added for scripts written for the BDFD announcement of 01/12/2026. It takes the same arguments and does the same thing; read the page of `$setAutomodAction` for the details.

## Syntax

```
$addAutoModAction[type;(channelID);(duration);(message)]
```

## Example

```bdfd
$addAutoModAction[type;channelID;duration;message]
```
