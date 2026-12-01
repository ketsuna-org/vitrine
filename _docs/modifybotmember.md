---
layout: doc
title: $modifyBotMember[]
translation_key: docs
category: "Moderation"
function_name: modifyBotMember
syntax: $modifyBotMember[(nick);(avatar);(banner);(bio);(reason);(guildID)]
description: "Changes the profile of the bot in this server: nickname, avatar, banner and bio."
---

# $modifyBotMember

Changes the profile of the bot in this server: nickname, avatar, banner and bio. Bot Creator function, not in the official BDFD wiki.

## Syntax

```
$modifyBotMember[(nick);(avatar);(banner);(bio);(reason);(guildID)]
```

## Parameters

| Parameter | Description |
|---|---|
| `nick` | Optional. The nickname. Empty: removes it. |
| `avatar` | Optional. An image URL. |
| `banner` | Optional. An image URL. |
| `bio` | Optional. The bio shown for the bot in this server. |
| `reason` | Optional. Reason recorded in the server audit log (512 characters at most). |
| `guildID` | Optional. The ID of the server. Empty or absent: the current server. |

## Return Value

- Nothing.

## Example

```bdfd
$modifyBotMember[Helper]
```
