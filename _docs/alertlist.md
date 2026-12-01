---
layout: doc
title: $alertList[]
translation_key: docs
category: "Automations"
function_name: alertList
syntax: $alertList[(separator);(field)]
description: Lists the alerts of the current server, one field each
premium: true
---
$alertList returns one field of every alert of the current server, joined by `separator`. Reading does not need Manage Server.

## Parameters

| Parameter | Description |
|---|---|
| `separator` | Optional. Default `, `. |
| `field` | Optional. `id` (default), `name`, `source`, `kind`, `channelID`, `action`, `status` or `lastError`. |

## Examples

```bdfd
Alerts: $alertList[\n;name]
```

## JavaScript bots

`await bc.alert.list()` returns an array of `{ id, name, source, kind, channelId, action, status, lastError }`.
