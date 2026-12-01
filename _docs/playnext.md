---
layout: doc
title: $playNext[]
translation_key: docs
category: "Music"
function_name: playNext
syntax: $playNext
description: "Moves on to the next track in the queue (same as $skipMusic)."
---
# $playNext — Moves on to the next track in the queue

## Syntax

```
$playNext
```

## Behavior

Skips the current track so the next one in the queue starts. It is implemented as a call to [$skipMusic](/docs/skipmusic/) and returns an empty string. It needs an active Lavalink player in the server.

## Parameters

None.

## Return Value

An empty string.

## Example

```bdfd
$playNext
$description[Playing the next track.]
```
