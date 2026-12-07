---
title: "Voting → Providers"
description: "Connecting voting providers in KaevCMS."
---

# Voting → Providers

A provider connects KaevCMS to an external ranking service. The CMS creates an invitation bound to a game account and reads voting events through the API.

## Available providers

<img :src="$withBase('/modules/ktreon.svg')" alt="KTreon" width="72" height="72" />

**[KTreon](/en/guide/voting-ktreon)** — game project ranking integration. Voting 0.6.0 supports one KTreon project.

## Connect a provider

1. Enable the module and apply migrations.
2. Open **Voting → Providers → KTreon**.
3. Save the project ID and API key, enable the provider and check the connection.
4. Configure [rewards](/en/guide/voting-rewards), test the complete workflow and explicitly open player access.

The provider and player access are disabled by default. Disabling the provider or closing access stops new invitations; existing invitations continue processing while the module remains enabled. Disabling the entire module stops synchronization.

[Detailed KTreon guide](/en/guide/voting-ktreon) · [Module overview](/en/guide/voting)
