---
layout: doc
title: $resumeTrack[]
translation_key: docs
category: "Music"
function_name: resumeTrack
syntax: $resumeTrack
description: "Resumes a paused track (alias of $resumeMusic)."
---
# $resumeTrack — Resumes a paused track (alias of $resumeMusic)

## Syntax

```
$resumeTrack
```

## Behavior

Resumes playback after a pause. It behaves exactly like [$resumeMusic](/docs/resumemusic/). Returns an empty string.

The music functions need the bot to be connected to a voice channel with a Lavalink node; without an active player the call reports the same error as `$resumemusic`.

## Parameters

None.

## Return Value

An empty string.

## Example

```bdfd
$resumeTrack
$description[Playback resumed.]
```
