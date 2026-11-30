# Voting

Voting 0.6.0 in KaevCMS 0.63.0 connects one [KTreon](https://ktreon.com) project. Players select their game account and server, vote on KTreon and receive the configured reward in Web Inventory when the vote is confirmed.

## Setup

1. In **Modules**, apply Voting migrations and enable the module.
2. In KTreon, create an integration key with `vote-intents:create` and `vote-events:read` permissions.
3. In **Voting → Providers → KTreon**, save the project ID and key, enable the provider and check the connection.
4. In **Rewards**, configure item bundles for each game server.
5. On a test installation, verify invitations, synchronization, grants and replay handling. Explicitly open player access after testing.

The scheduler synchronizes votes every five minutes. A vote can grant a reward only once; the default policy waits for confirmation. Old invitations cannot grant new rewards after account ownership changes.

[Full Voting guide](https://github.com/tkachikaev/KaevCMS/blob/main/docs/en/VOTING.md) · [Delivering items to the game](/en/guide/reward-delivery)
