---
layout: doc
title: $startForumPost[]
translation_key: docs
category: "Moderation"
function_name: startForumPost
syntax: $startForumPost[forumID;title;message;(tags);(autoArchiveDuration);(returnID);(reason)]
description: "Another name of $createForumPost: same arguments, same result."
---

# $startForumPost

`$startForumPost` is another name of `$createForumPost[]`, added for scripts written for the BDFD announcement of 01/12/2026. It takes the same arguments and does the same thing; read the page of `$createForumPost` for the details.

## Syntax

```
$startForumPost[forumID;title;message;(tags);(autoArchiveDuration);(returnID);(reason)]
```

## Example

```bdfd
$startForumPost[forumID;title;message;tags;autoArchiveDuration;returnID;reason]
```
