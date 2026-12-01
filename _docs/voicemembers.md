---
layout: doc
title: $voiceMembers[]
translation_key: docs
category: "Entity Info"
function_name: voiceMembers
syntax: $voiceMembers[(channelID);(separator)]
description: "Another name of $channelVoiceMemberIDs: same arguments, same result."
---

# $voiceMembers

`$voiceMembers` is another name of `$channelVoiceMemberIDs[]`, added for scripts written for the BDFD announcement of 01/12/2026. It takes the same arguments and does the same thing; read the page of `$channelVoiceMemberIDs` for the details.

## Syntax

```
$voiceMembers[(channelID);(separator)]
```

## Example

```bdfd
$voiceMembers[channelID;separator]
```
