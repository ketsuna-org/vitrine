---
layout: doc
title: $skipTrack[]
translation_key: docs
category: "Music"
function_name: skipTrack
syntax: $skipTrack
description: "Skips the current track (alias of $skipMusic)."
---
# $skipTrack — Skips the current track (alias of $skipMusic)

## Syntax

```
$skipTrack
```

## Behavior

Skips the track that is playing and starts the next one in the queue. It behaves exactly like [$skipMusic](/docs/skipmusic/). Returns an empty string.

The music functions need the bot to be connected to a voice channel with a Lavalink node; without an active player the call reports the same error as `$skipmusic`.

## Parameters

None.

## Return Value

An empty string.

## Example

```bdfd
$skipTrack
$description[Skipped to the next track.]
```
