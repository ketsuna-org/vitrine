---
layout: doc
title: $isPaused[]
translation_key: docs
category: "Music"
function_name: isPaused
syntax: $isPaused
description: "Returns true when the music player of the server is paused."
---
# $isPaused — Is the player paused?

## Syntax

```
$isPaused
```

## Behavior

Alias of `$lavalinkIsPaused`. Returns `true` when the player is paused and `false` otherwise, including when nothing is playing.

## Parameters

None.

## Return Value

`true` or `false`.

## Example

```bdfd
$if[$isPaused==true]
$resumeTrack
$description[Resumed.]
$else
$pauseTrack
$description[Paused.]
$endif
```
