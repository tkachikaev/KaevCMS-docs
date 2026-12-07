---
title: "Voting — vote rewards in KaevCMS"
description: "Configure voting providers, rewards and history in KaevCMS."
---

# Voting

<img :src="$withBase('/modules/voting.webp')" alt="Voting module icon" width="72" height="72" />

The free **Voting module (0.6.0)** rewards players for voting for your project on [KTreon](https://ktreon.com). It requires KaevCMS **0.63.0** or later.

Players select a game account and server in their account area, open the voting invitation and receive items in Web Inventory after the vote event is processed. At most one reward bundle is granted per vote.

## Getting started

1. As site owner, open **Modules**, enable Voting and apply pending migrations.
2. Connect [KTreon](/en/guide/voting-ktreon) and check the connection.
3. Configure [rewards](/en/guide/voting-rewards) for game servers.
4. On an isolated test installation, verify invitations, statuses and rewards, and ensure the scheduler works. Only then open player access in provider settings.

## [Providers](/en/guide/voting-providers)

<img :src="$withBase('/modules/ktreon.svg')" alt="KTreon" width="72" height="72" />

**[KTreon](/en/guide/voting-ktreon)** — obtaining a project ID and API key, checking the connection and opening player access.

## [Rewards](/en/guide/voting-rewards)

Configure a separate bundle for each GameServer and the reward policy. Items enter Web Inventory; transfer to a character requires the [delivery mechanism](/en/guide/reward-delivery).

## [History and synchronization](/en/guide/voting-history)

Check processed votes, recipients, reward reasons and synchronization status.

::: info
Version 0.63.0 supports one KTreon project. Votes made directly on KTreon without a CMS invitation do not earn rewards.
:::

[Technical module documentation](https://github.com/tkachikaev/KaevCMS/blob/0.63.0/docs/en/VOTING.md)
