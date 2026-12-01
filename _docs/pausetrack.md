---
layout: doc
title: $pauseTrack[]
translation_key: docs
category: "Music"
function_name: pauseTrack
syntax: $pauseTrack
description: "Pauses the current track (alias of $pauseMusic)."
---
# $pauseTrack — Pauses the current track (alias of $pauseMusic)

## Syntax

```
$pauseTrack
```

## Behavior

Pauses the player. It behaves exactly like [$pauseMusic](/docs/pausemusic/). Resume with [$resumeTrack](/docs/resumetrack/). Returns an empty string.

The music functions need the bot to be connected to a voice channel with a Lavalink node; without an active player the call reports the same error as `$pausemusic`.

## Parameters

None.

## Return Value

An empty string.

## Example

```bdfd
$pauseTrack
$description[Playback paused.]
```
