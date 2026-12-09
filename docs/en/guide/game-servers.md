# Connecting game servers

KaevCMS stores website data in its own database and uses **separate external connections** for LoginServer and GameServer.

## Integration model

- **LoginServer**: game account operations.
- **GameServer**: characters, statistics and selected game functions.
- **Drivers**: schema-specific compatibility.
- **Diagnostics**: connection and database schema checks without exposing credentials.

KaevCMS 0.63.0 includes profiles for **L2J Mobius, Mobius Legacy, RUSaCis, Lucera 2, aCis and L2J Server**. Available features depend on the database schema; bundled Lucera 2 supports heroes and castles but not character rescue. The **[JSON Driver Builder (Beta)](/en/guide/driver-builder)** lets administrators map database tables and columns for other Java builds **without writing a PHP driver**. The builder currently targets **MySQL/MariaDB**, and each game build still needs compatibility tests.

## Bundled profiles in 0.63.0

| Build | Password format | Features |
| --- | --- | --- |
| Lucera 2 (C6 / Classic) | Whirlpool/Base64 with `PasswordHash=whirlpool2` | Accounts, characters, active subclasses, online counts, rankings, heroes, castles. Character rescue is unavailable. |
| aCis (Interlude) | BCrypt $2a$ | Accounts, characters, rankings, heroes, castles, character rescue when validation passes. |
| L2J Server (High Five) | SHA-1/Base64 | Accounts, characters, rankings, heroes, castles, character rescue when validation passes. |
| L2J Mobius, Mobius Legacy, RUSaCis | According to the selected profile | Unified JSON engine; RUSaCis character rescue has been fixed. |

Test your specific revision on an isolated database: registration, game-client sign-in, password changes and game operations. Rescue requires a transactional table, unique ID, ownership and offline checks.

## Driver Builder (Beta)

If your build is not in the built-in list, open **Servers → Drivers** to create a custom LoginServer or GameServer JSON profile.

**[Create and activate a driver](/en/guide/driver-builder)** · **[Import and export JSON](/en/guide/driver-json)**

Profiles can be shared with other administrators without database passwords or hosts.

## Setup sequence

1. Open game-server management in the administrator panel.
2. Create a LoginServer connection and choose the relevant driver.
3. Enter credentials for a dedicated database account with appropriate restricted rights.
4. Save the LoginServer connection settings.
5. Add the related GameServer and save its connection settings.
6. Enable available public statistics and other features if needed.

::: warning
Do not expose MySQL to the entire internet. Prefer a private network, firewall restrictions and dedicated database credentials.
:::

## TLS for external game databases

Available since 0.64.0. TLS is optional and separate from website HTTPS and driver mappings.

1. Obtain the database server's trusted CA certificate or CA bundle in PEM format (`.pem` or `.crt`).
2. On the CMS host put it in the private directory `storage/app/database-ca` (create it if needed). PHP must be able to read it; only trusted operators should be able to change it. Never copy the database server's private key.
3. In the LoginServer or separate GameServer database settings, enter only the CA filename (e.g. `mysql-ca.pem`) in **Database TLS CA certificate**. Do not enter a URL or full path.
4. Use the database DNS name or IP covered by the certificate, not a local Unix socket or localhost. PDO MySQL with mysqlnd and OpenSSL is required.
5. Check the connection, save, and re-apply/verify the JSON profile if required.

A GameServer using the LoginServer connection inherits its TLS setting. An empty CA field disables TLS. With TLS configured, CMS always verifies server identity and the negotiated cipher; there is no fallback to plaintext. Require SSL on the database server as well (for example `REQUIRE SSL` for the CMS account), restrict network access and back up CA files separately.

For a custom private CA directory, the server operator may set `EXTERNAL_DB_TLS_CA_DIRECTORY` in .env and refresh the configuration cache. Do not place CA files under the public web root. If TLS verification fails, correct the CA or host instead of bypassing validation.

## Public online API

[Configure online integration](/en/guide/server-online) for KTreon and other aggregators.

## Delivering items to the game

To deliver Web Inventory rewards, **install `kaev_reward_queue` into the GameServer database and configure a GameServer-side consumer**. See **[Delivering items to the game](/en/guide/reward-delivery)** for step-by-step instructions.

## Feature availability

Item names and icons, rankings, web inventory, rewards and character rescue depend on tables, drivers and sometimes external game-side handlers. A reward marked queued does **not** prove an item has been delivered in-game.

[Upstream integration details](https://github.com/tkachikaev/KaevCMS/blob/0.63.0/docs/en/GAME_INTEGRATION.md) · [Reward queue contract](https://github.com/tkachikaev/KaevCMS/tree/main/integrations/reward-queue)

