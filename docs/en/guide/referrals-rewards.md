---
title: "Referrals — configure rewards"
description: "Configure referral levels, items, rewarded friend limits and scheduled checks."
---

# Configure referral rewards

## 1. Enable invitations

Open **Administration → Referrals**. Turn on **Invitations** in the header or under **General settings**.

Set the invitation lifetime to **1–30 days**. The default is **7 days**. The friend should open the link and register a new website account during that period.

## 2. Choose a GameServer

Select a game server using the button at the top. For this server:

1. Enable server participation.
2. Enable rewards for the **Inviter**, the **Invitee**, or both.
3. Use **Pause checks** if you need to temporarily stop processing without losing history.

Each GameServer has **independent** rules.

## 3. Add milestones

The right side shows **Inviter** and **Invitee** panels. For each reward you want to configure, enter:

- The friend's required **character level**.
- The reward **item ID** for your game build.
- The **number of items** to give.

Click **+** to save. You can configure up to **30 levels per recipient side** on each GameServer. Names and icons are normally looked up from the item catalog; if an item is missing there, verify its ID against your game build.

::: tip Example
At **level 20**, give the inviter 10 items and the invitee 5. At **level 40**, you can choose a different reward. You control every value.
:::

## 4. Limit rewarded friends

**Maximum rewarded invitees** controls how many friends one player can earn rewards from **on the selected GameServer**.

- **Default for new settings: 3**.
- Leave the field **empty** to remove the limit.
- It limits **reward eligibility**, not friend registrations.

## 5. Enable background checks

Referrals uses the existing KaevCMS scheduler. Your hosting Cron job must run:

```text
php artisan schedule:run
```

**Every minute.** The module itself schedules level scans and reward grants approximately **every five minutes**. No separate referrals daemon is required.

Levels are read from your game database through the configured driver. Rewards appear in **Web Inventory** first; the player separately requests delivery into the game.

::: warning
The invited player must use a **new game account created through KaevCMS after accepting the invitation**, with an eligible character on the appropriate server. Existing or imported accounts do not count.
:::

If rewards are delayed, open the **Invitation journal** and **Reward journal** in administration. Check the invitation state, GameServer connection, Cron and active milestone rules.

[Referrals overview](/en/guide/referrals) · [Mail and Cron](/en/guide/mail) · [Item delivery](/en/guide/reward-delivery).
