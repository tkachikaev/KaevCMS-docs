---
title: "Voting → Providers → KTreon"
description: "Connect KTreon: project ID, API key, verification and launch."
---

# Connect KTreon

<img :src="$withBase('/modules/ktreon.svg')" alt="KTreon" width="72" height="72" />

[KTreon](https://ktreon.com) is a game project ranking service. The integration lets KaevCMS reward confirmed votes without manually verifying each player.

## 1. Get the project ID and API key

1. Open [KTreon](https://ktreon.com) and sign in as the project owner.
2. Add your project if necessary and ensure it is published.
3. Open **My projects → Project → Voting integration**.
4. Create an integration key with both permissions:

| Permission | Purpose |
| --- | --- |
| `vote-intents:create` | Create voting invitations |
| `vote-events:read` | Read voting events for rewards |

5. Copy the **project ID** and **API key**. The key is shown only once. Never publish it or share it with players.

## 2. Configure KaevCMS

1. Enable Voting in **Modules** and apply pending migrations.
2. Open **Voting → Providers → KTreon**.
3. Enter the project ID and API key.
4. Enable the provider. Keep the safe policy for pending votes: **wait for confirmation**.
5. Save settings.

The project ID is not a game server ID, and the API key is not your KTreon account password. The key is encrypted using `APP_KEY`; leaving the field empty when saving preserves the existing key. Key rotation for the same project is allowed. Changing the project is blocked once invitation bindings, processed events or a nonzero cursor exist.

## 3. Check the connection

Select **Check connection**. KaevCMS reads at most one event over HTTPS without creating a vote, moving the saved cursor or granting items. A successful check confirms read access only.

If it fails, verify project publication, the project ID, both key permissions and outbound HTTPS access to `ktreon.com` from your CMS server.

## 4. Configure rewards and test

Open [Voting → Rewards](/en/guide/voting-rewards) and create an enabled, nonempty bundle for the target game server. On an isolated test installation, verify invitation creation, status changes, Web Inventory rewards and replay without duplicate rewards. Ensure the scheduler works.

## 5. Open player access

Under **Voting → Providers → KTreon → Player access**, confirm testing and open access.

The player opens Voting in the CMS account area, chooses an owned active game account and server, goes to KTreon, signs in there and votes. A vote directly on KTreon without a CMS invitation does not earn a reward.

## 6. Synchronization and key rotation

The scheduler checks events every five minutes. **Synchronize now** is available in provider settings. Check the results in [History](/en/guide/voting-history).

Key rotation, authorization failures or decryption errors close player access. Resolve the cause, check the connection again and explicitly reopen access.

[KTreon](https://ktreon.com) · [All providers](/en/guide/voting-providers) · [Technical guide](https://github.com/tkachikaev/KaevCMS/blob/0.63.0/docs/en/VOTING.md)
