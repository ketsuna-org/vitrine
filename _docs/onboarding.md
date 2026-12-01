---
layout: doc
title: $onboarding[]
translation_key: docs
category: "Entity Info"
function_name: onboarding
syntax: $onboarding[(guildID);(field)]
description: "Reads the onboarding settings of the server."
---

# $onboarding

Reads the onboarding settings of the server. Bot Creator function, not in the official BDFD wiki.

## Syntax

```
$onboarding[(guildID);(field)]
```

## Parameters

| Parameter | Description |
|---|---|
| `guildID` | Optional. The ID of the server. Empty or absent: the current server. |
| `field` | Optional. `enabled`, `mode`, `default_channel_ids`, `prompts`, or any path. |

## Return Value

- The whole onboarding as JSON, or the requested field.

## Example

```bdfd
$onboarding[;enabled]
```
