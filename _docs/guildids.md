---
layout: doc
title: $guildIDs[]
translation_key: docs
category: "Entity Info"
function_name: guildIDs
syntax: $guildIDs[(Amount;Separator;Offset)]
description: Returns the IDs of the servers in which the bot is present (10 by default, -1 for all), separated by a comma unless a separator is given. Not in BibiScript.
---

# $guildIDs[] — IDs of the Servers

`$guildIDs[]` returns the Discord IDs of the servers where the bot is installed, in the order returned by Discord. It is the way to go through every server in a scheduled task, which has no current server. ``$serverIDs`` does the same.

## Syntax

```
$guildIDs[(Amount;Separator;Offset)]
```

## Parameters

| Parameter | Description |
|---|---|
| `Amount` | Optional. The number of IDs to return: a whole number, or `-1` for every server. If omitted or empty, 10. Any other value raises `Amount must be a whole number, or -1 for every server.` |
| `Separator` | Optional. The text placed between IDs. If omitted or empty, a comma. |
| `Offset` | Optional. How many servers to skip first (0 by default). Read the list in batches: `$guildIDs[100;,;0]`, then `$guildIDs[100;,;100]`... A negative value raises `Offset must be a whole number of 0 or more.` |

## Return value

The IDs as one text, empty when there are none (or past the end of the list).

## Examples

### Process the servers by batches of 100

```bdfd
$var[start;$ifEmpty[$getVar[cursor];0]]
$textSplit[$serverIDs[100;,;$var[start]];,]
$loop[$splitTextCount]
$dbSpace[guild;$splitText[$i]]
$var[_;$dbIncrement[daily;runs;n;1]]
$endLoop
$setVar[cursor;$sum[$var[start];100]]
```

The list is read from Discord (200 servers per request): read it once per run, not once per server. A script stops after 100 000 execution steps, so a very large bot processes the servers by batches.
