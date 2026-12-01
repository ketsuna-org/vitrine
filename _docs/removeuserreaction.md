---
layout: doc
title: $removeUserReaction[]
translation_key: docs
category: "Moderation"
function_name: removeUserReaction
syntax: $removeUserReaction[channelID;messageID;emoji;userID]
description: "Another name of $deleteUserMessageReaction: same arguments, same result."
---

# $removeUserReaction

`$removeUserReaction` is another name of `$deleteUserMessageReaction[]`, added for scripts written for the BDFD announcement of 01/12/2026. It takes the same arguments and does the same thing; read the page of `$deleteUserMessageReaction` for the details.

## Syntax

```
$removeUserReaction[channelID;messageID;emoji;userID]
```

## Example

```bdfd
$removeUserReaction[channelID;messageID;emoji;userID]
```
