---
title: "Voting → Rewards"
description: "Configure item bundles for each game server and reward policies."
---

# Voting rewards

## Configure a reward bundle

1. Open **Voting → Rewards**.
2. Select a GameServer associated with a LoginServer.
3. Add item IDs and quantities. Up to 100 distinct items are supported; names and icons come from the CMS item catalogue.
4. Enable the nonempty bundle and save. Repeat for other servers if needed.

For example, one server can offer 10 units of an item and another can offer a different bundle. Use item IDs from your own game build.

Items are granted to the user's Web Inventory for the selected server. Transfer to a character requires the [delivery queue](/en/guide/reward-delivery).

## Reward policy

Set the policy in KTreon provider settings.

| Status | Reward |
| --- | --- |
| pending | Wait for confirmation (default), or grant immediately if explicitly configured |
| accepted | Grant once when conditions are met |
| rejected / revoked | No new reward; previously granted items remain |

::: warning
Waiting for confirmation is recommended: a vote rewarded immediately may later be rejected, and granted items are not removed.
:::

The recipient is bound before invitation creation; reward contents are captured on first vote processing. Editing the bundle does not change saved rewards. Unlinking or relinking a game account invalidates old invitations for new rewards. A missing bundle or unavailable recipient at first processing is not rewarded retroactively.

[Connect KTreon](/en/guide/voting-ktreon) · [Reward history](/en/guide/voting-history) · [Technical guide](https://github.com/tkachikaev/KaevCMS/blob/0.63.0/docs/en/VOTING.md)
