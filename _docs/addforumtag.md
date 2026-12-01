---
layout: doc
title: $addForumTag[]
translation_key: docs
category: "Moderation"
function_name: addForumTag
syntax: $addForumTag[forumID;name;(emoji);(moderated);(reason);(returnID)]
description: "Adds a tag to a forum or media channel (20 tags at most)."
---

# $addForumTag

Adds a tag to a forum or media channel (20 tags at most). Bot Creator function, not in the official BDFD wiki.

## Syntax

```
$addForumTag[forumID;name;(emoji);(moderated);(reason);(returnID)]
```

## Parameters

| Parameter | Description |
|---|---|
| `forumID` | **Required.** The ID of the forum. |
| `name` | **Required.** The name of the tag, 1 to 20 characters. |
| `emoji` | Optional. A Unicode emoji or the ID of a custom emoji. |
| `moderated` | Optional. `yes`: only moderators can use the tag. |
| `reason` | Optional. Reason recorded in the server audit log (512 characters at most). |
| `returnID` | Optional. `yes` returns the ID of what was created, nothing by default. |

## Return Value

- The ID of the new tag with `returnID` yes, nothing otherwise.

## Example

```bdfd
$addForumTag[123456789;Bug;🐛;no;;yes]
```
