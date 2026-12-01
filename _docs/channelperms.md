---
layout: doc
title: $channelPerms[]
translation_key: docs
category: "Permission"
function_name: channelPerms
syntax: $channelPerms[channelID;(memberOrRoleID);(separator)]
description: "Lists the effective permissions of a member or a role in one channel. Same function as $channelPermissions."
---
# $channelPerms

`$channelPerms` is another name of `$channelPermissions[]`: it **lists what a member or a role can really do in one channel**, with the channel overwrites applied.

## Syntax

```
$channelPerms[channelID;(memberOrRoleID);(separator)]
```

## Parameters

| Parameter | Description |
|---|---|
| `channelID` | Required. The ID of a channel of the server. |
| `memberOrRoleID` | Optional. A member or a role. By default the author of the command. |
| `separator` | Optional. Text placed between two permissions, `, ` by default. |

## Example

```bdfd
$channelPerms[$channelID;$authorID]
```

See `$channelPermissions[]` for the details.
