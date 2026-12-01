---
layout: doc
title: $pollVoters[]
translation_key: docs
category: "Polls"
function_name: pollVoters
syntax: $pollVoters[channelID;messageID;answerID;(separator);(limit)]
description: "Lists the users who voted for one answer of a poll."
---

# $pollVoters

Lists the users who voted for one answer of a poll. Bot Creator function, not in the official BDFD wiki.

## Syntax

```
$pollVoters[channelID;messageID;answerID;(separator);(limit)]
```

## Parameters

| Parameter | Description |
|---|---|
| `channelID` | **Required.** The ID of the channel. |
| `messageID` | **Required.** The ID of the message. |
| `answerID` | **Required.** The number of the answer in the poll (1 for the first). |
| `separator` | Optional. Text placed between two values, `, ` by default. |
| `limit` | Optional. 1 to 100, 100 by default. |

## Return Value

- The user IDs joined by the separator.

## Example

```bdfd
$pollVoters[$channelID;$messageID;1;, ]
```
