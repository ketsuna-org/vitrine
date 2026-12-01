---
layout: doc
title: $startStage[]
translation_key: docs
category: "Moderation"
function_name: startStage
syntax: $startStage[channelID;topic;(privacyLevel);(notify);(eventID)]
description: "Another name of $createStageInstance: same arguments, same result."
---

# $startStage

`$startStage` is another name of `$createStageInstance[]`, added for scripts written for the BDFD announcement of 01/12/2026. It takes the same arguments and does the same thing; read the page of `$createStageInstance` for the details.

## Syntax

```
$startStage[channelID;topic;(privacyLevel);(notify);(eventID)]
```

## Example

```bdfd
$startStage[channelID;topic;privacyLevel;notify;eventID]
```
