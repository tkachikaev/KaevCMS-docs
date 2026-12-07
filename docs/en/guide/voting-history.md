---
title: "Voting → History and synchronization"
description: "Check votes, reward grants, scheduler and synchronization errors."
---

# History and synchronization

## Automatic processing

The CMS scheduler runs `kaevcms:voting-sync` every five minutes, up to 100 events per run. No separate worker is needed. Provider settings show the last successful synchronization, error and retry time.

The Owner and Administrator can select **Synchronize now** (up to five events per request). To run manually from the CMS root:

```bash
php artisan kaevcms:voting-sync --pages=1
```

The command processes one page of up to 25 events. Both manual methods respect retry intervals. If page processing fails, its changes roll back and the cursor does not move.

## History

**Voting → History** shows the game account, server, vote status, result, reward reason and contents. Filter by server, vote status, reward state or game login. Players see only their own history while the module is enabled.

## Troubleshooting

| Problem | What to check |
| --- | --- |
| Connection failure | Project ID, publication, key permissions, HTTPS access to KTreon |
| Rate limit | Wait until the displayed retry time |
| Missing reward | Status and reason in history, selected account, bundle and scheduler |
| Key error | Rotate the key for the same project if necessary, check the connection and reopen access |

Do not reset the cursor or grant a duplicate reward because of a delay. Keep `APP_KEY`, a consistent backup of the entire CMS database and the game delivery queue. Restoring an old backup after items were delivered does not itself prevent duplicate grants.

[Module overview](/en/guide/voting) · [KTreon setup](/en/guide/voting-ktreon) · [Technical guide](https://github.com/tkachikaev/KaevCMS/blob/0.63.0/docs/en/VOTING.md)
