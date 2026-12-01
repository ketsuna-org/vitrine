---
layout: doc
title: $addSoundboardSound[]
translation_key: docs
category: "Soundboard"
function_name: addSoundboardSound
syntax: $addSoundboardSound[guildID;name;file;(emoji);(volume);(reason)]
description: "Another name of $createSoundboardSound: same arguments, same result."
---

# $addSoundboardSound

`$addSoundboardSound` is another name of `$createSoundboardSound[]`, added for scripts written for the BDFD announcement of 01/12/2026. It takes the same arguments and does the same thing; read the page of `$createSoundboardSound` for the details.

## Syntax

```
$addSoundboardSound[guildID;name;file;(emoji);(volume);(reason)]
```

## Example

```bdfd
$addSoundboardSound[guildID;name;file;emoji;volume;reason]
```
