---
layout: doc
title: $deleteIntegration[]
translation_key: docs
category: "Moderation"
function_name: deleteIntegration
syntax: $deleteIntegration[integrationID;(guildID);(reason)]
description: "Removes an integration from the server."
---

# $deleteIntegration

Removes an integration from the server. Bot Creator function, not in the official BDFD wiki.

## Syntax

```
$deleteIntegration[integrationID;(guildID);(reason)]
```

## Parameters

| Parameter | Description |
|---|---|
| `integrationID` | **Required.** The ID of the integration. |
| `guildID` | Optional. The ID of the server. Empty or absent: the current server. |
| `reason` | Optional. Reason recorded in the server audit log (512 characters at most). |

## Return Value

- Nothing.

## Example

```bdfd
$deleteIntegration[123456789]
```
