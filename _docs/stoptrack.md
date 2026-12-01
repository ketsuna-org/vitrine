---
layout: doc
title: $stopTrack[]
translation_key: docs
category: "Music"
function_name: stopTrack
syntax: $stopTrack
description: "Stops playback (alias of $stopMusic)."
---
# $stopTrack — Stops playback (alias of $stopMusic)

## Syntax

```
$stopTrack
```

## Behavior

Stops the player. It behaves exactly like [$stopMusic](/docs/stopmusic/). Returns an empty string.

The music functions need the bot to be connected to a voice channel with a Lavalink node; without an active player the call reports the same error as `$stopmusic`.

## Parameters

None.

## Return Value

An empty string.

## Example

```bdfd
$stopTrack
$description[Playback stopped.]
```
