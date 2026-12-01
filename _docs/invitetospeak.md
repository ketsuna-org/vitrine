---
layout: doc
title: $inviteToSpeak[]
translation_key: docs
category: "Moderation"
function_name: inviteToSpeak
syntax: $inviteToSpeak[channelID;(userID);(invite)]
description: "Lets a member speak on a stage channel (or `no` to make them a listener again). Without a user, acts on the bot."
---

# $inviteToSpeak

Lets a member speak on a stage channel (or `no` to make them a listener again). Without a user, acts on the bot. Bot Creator function, not in the official BDFD wiki.

## Syntax

```
$inviteToSpeak[channelID;(userID);(invite)]
```

## Parameters

| Parameter | Description |
|---|---|
| `channelID` | **Required.** The ID of the channel. |
| `userID` | Optional. The member. Empty: the bot. |
| `invite` | Optional. `yes` (default) or `no`. |

## Return Value

- Nothing.

## Example

```bdfd
$inviteToSpeak[$channelID;$authorID]
```
