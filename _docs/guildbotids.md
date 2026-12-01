---
layout: doc
title: $guildBotIDs[]
translation_key: docs
category: "Entity Info"
function_name: guildBotIDs
syntax: $guildBotIDs[(guildID);(separator)]
description: "Lists the IDs of the bot accounts of a server."
---
# $guildBotIDs

`$guildBotIDs` lists the IDs of the **bot accounts** among the members of a server the bot is in. The first 1000 members of the server are read.

## Syntax

```
$guildBotIDs[(guildID);(separator)]
```

## Parameters

| Parameter | Description |
|---|---|
| `guildID` | Optional. A server the bot is in. By default the current server. |
| `separator` | Optional. Text placed between two IDs, `, ` by default. |

## Example

```bdfd
Bots here: $guildBotIDs[$guildID; ]
```

`$botCount[guildID]` returns how many there are.
