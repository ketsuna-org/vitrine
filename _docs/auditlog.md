---
layout: doc
title: $auditLog[]
translation_key: docs
category: "Audit log"
function_name: auditLog
syntax: $auditLog[guildID;actionType;property;(index);(executorID);(targetID)]
description: "Another name of $fetchAuditLog: same arguments, same result."
---

# $auditLog

`$auditLog` is another name of `$fetchAuditLog[]`, added for scripts written for the BDFD announcement of 01/12/2026. It takes the same arguments and does the same thing; read the page of `$fetchAuditLog` for the details.

## Syntax

```
$auditLog[guildID;actionType;property;(index);(executorID);(targetID)]
```

## Example

```bdfd
$auditLog[guildID;actionType;property;index;executorID;targetID]
```
