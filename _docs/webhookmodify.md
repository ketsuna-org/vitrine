---
layout: doc
title: $webhookModify[]
translation_key: docs
category: "Webhooks"
function_name: webhookModify
syntax: $webhookModify[webhookID;name;channelID;(reason)]
description: "Another name of $editWebhook: same arguments, same result."
---

# $webhookModify

`$webhookModify` is another name of `$editWebhook[]`, added for scripts written for the BDFD announcement of 01/12/2026. It takes the same arguments and does the same thing; read the page of `$editWebhook` for the details.

## Syntax

```
$webhookModify[webhookID;name;channelID;(reason)]
```

## Example

```bdfd
$webhookModify[webhookID;name;channelID;reason]
```
