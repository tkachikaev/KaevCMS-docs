---
title: "Referrals — KaevCMS"
description: "Invite friends and reward character level milestones with game items in KaevCMS."
---

# Referrals

<img src="https://raw.githubusercontent.com/tkachikaev/KaevCMS/1e3b2148f557421fcae6eb5c1151fbae82896512/modules/referrals/assets/module.webp" width="72" height="72" alt="Referrals module icon" />

Players share a **personal invitation link**. A friend creates a new KaevCMS website account, starts playing and reaches configured character levels. The **inviter, the invited player, or both** can receive item rewards.

Rewards go to **Web Inventory**, not wallet coins or directly to a character. Players can transfer their inventory items to a character using the normal delivery feature.

::: info Availability
Referrals **1.0.1** is present in the source code and requires **KaevCMS 0.57.0+**. Check [official releases](https://github.com/tkachikaev/KaevCMS/releases) before installing. Test registration, GameServer access and reward delivery on a separate installation before enabling it for players.
:::

## Example

You can create rules like these for a GameServer:

| Friend reaches | Inviter receives | Friend receives |
| --- | --- | --- |
| Level 20 | 10 game items | 5 game items |
| Level 40 | 20 game items | 10 game items |

**These are only examples.** You choose the actual levels, item IDs and quantities for each game server.

## Set up referrals

1. Under **Administration → Modules**, enable **Referrals** and apply its migrations.
2. Open **Referrals** and choose a game server.
3. Enable global **Invitations** and participation for that game server.
4. Choose who earns rewards: **Inviter**, **Invitee**, or both.
5. Add milestones with **character level**, **item ID** and **quantity**.
6. Make sure the game driver can read character levels and that the [KaevCMS scheduler](/en/guide/mail) runs.

**[Configure rewards and limits step by step →](/en/guide/referrals-rewards)**

## How a player invites a friend

1. Open **Invite a friend** in the player account and copy the personal link.
2. Share the link. The friend's browser remembers the invitation for the period set by the administrator (**7 days by default**).
3. The friend **registers a new KaevCMS account**, using standard registration or an enabled social provider.
4. The friend **creates a new game account through KaevCMS** and starts playing. The module checks character levels automatically.
5. Once a milestone is met, rewards arrive in the relevant players' **Web Inventory**.

::: warning
Signing in with an **existing KaevCMS account** does not create a referral. Existing or imported **game accounts** do not qualify either: the game account must be created through KaevCMS after the invitation is accepted.
:::

## Progress and rewards

- Reaching a milestone with **one character** is enough; levels across multiple characters are not added together.
- The module checks levels through the GameServer driver. **Check progress** is also available in the account area, subject to a roughly **five-minute** cooldown for each invitation/server pair.
- The configured reward rules are snapshotted when participation on a GameServer is first confirmed. Changing rules later **does not rewrite already promised rewards** for that invitation/server.
- Players can see progress and their reward history. Administrators have invitation and reward journals.

## If rewards do not arrive

Check that invitations, the server and relevant reward side are enabled; the friend created a **new game account through KaevCMS**; the right character exists; the game driver works; and Cron is running. Reward processing happens in the background and may take a little time.

[Configure rewards](/en/guide/referrals-rewards) · [Deliver items into the game](/en/guide/reward-delivery) · [Technical Referrals documentation](https://github.com/tkachikaev/KaevCMS/blob/main/docs/en/REFERRALS.md).
