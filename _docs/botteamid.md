---
layout: doc
title: $botTeamID[]
translation_key: docs
category: "Entity Info"
function_name: botTeamID
syntax: $botTeamID
description: "Returns the ID of the Discord team that owns the bot application."
---
# $botTeamID — ID of the team that owns the bot

## Syntax

```
$botTeamID
```

## Behavior

Reads the `team.id` field of the bot application returned by Discord. When the application belongs to a single user and not to a team, the result is an empty string. See also `$botTeamName` and `$botTeamCreatedAt`.

## Parameters

None.

## Return Value

A Discord snowflake, or an empty string when the bot has no team.

## Example

```bdfd
$description[Team ID: $botTeamID]
```
