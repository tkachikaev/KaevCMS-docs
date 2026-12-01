# Voting

**Voting 0.6.0** requires KaevCMS **0.63.0** or newer and connects one [KTreon](https://ktreon.com) project. Players select a game account and server, vote through KTreon and receive configured items in Web Inventory.

## Connect the provider

1. Enable Voting under **Modules** and apply pending migrations. If upgrading an existing module, update its database first, especially before changing game account ownership.
2. In KTreon, open **My projects → Project → Voting integration**, create a key with `vote-intents:create` and `vote-events:read` permissions. Copy the project ID and key (shown only once).
3. Under **Voting → Providers → KTreon**, save the ID and key, enable the provider and test the connection. The HTTPS test reads an event without creating a vote or granting a reward.
4. Under **Rewards**, select a game server, add up to 100 distinct items, enable the bundle and save.
5. On a test installation, verify invitation creation, synchronization, reward delivery and event replay. Explicitly open player access in provider settings after testing.

The provider and player access are disabled by default. The Owner and Administrator manage settings; the Auditor has read-only access. The key is encrypted. Rotating a key for the same project is allowed; changing projects is blocked once integration history exists.

## Reward policy

| KTreon status | Reward |
| --- | --- |
| pending | Wait for confirmation by default; immediate rewards only if explicitly configured |
| accepted | Grant once when conditions are met |
| rejected / revoked | No new reward; previously granted items are retained |

Votes made directly on KTreon without a CMS invitation do not earn rewards. Reward contents are captured on first event processing. Unlinking or relinking an account invalidates old invitations; previously granted items stay with the original user.

## Synchronization and history

The scheduler runs `kaevcms:voting-sync` every five minutes, up to 100 events per run; no separate worker is needed. To run it manually from the CMS root:

```bash
php artisan kaevcms:voting-sync --pages=1
```

The command processes up to 25 events and respects retry intervals. History shows vote status, recipient, server, result, reward reason and contents. Players see only their own history.

Closing player access or disabling the provider stops new invitations, but existing invitations continue processing while the module remains enabled. Disabling the entire module stops synchronization.

## Missing rewards

Check the status and reason in history, account availability, reward bundle and scheduler. For connection failures, verify the project ID, key permissions and HTTPS access to KTreon. For rate limits, wait until the retry time. Do not reset the cursor or grant a duplicate reward because of a synchronization delay. Keep consistent backups of the CMS database and delivery queue.

[Full Voting guide](https://github.com/tkachikaev/KaevCMS/blob/0.63.0/docs/en/VOTING.md) · [Delivering items to the game](/en/guide/reward-delivery)
