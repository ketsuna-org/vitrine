---
layout: doc
title: $modifySticker[]
translation_key: docs
category: "Stickers"
function_name: modifySticker
syntax: $modifySticker[stickerID;name;description;tags;(reason)]
description: "Another name of $editSticker: same arguments, same result."
---

# $modifySticker

`$modifySticker` is another name of `$editSticker[]`, added for scripts written for the BDFD announcement of 01/12/2026. It takes the same arguments and does the same thing; read the page of `$editSticker` for the details.

## Syntax

```
$modifySticker[stickerID;name;description;tags;(reason)]
```

## Example

```bdfd
$modifySticker[stickerID;name;description;tags;reason]
```
