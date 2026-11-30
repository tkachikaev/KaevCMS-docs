# Administration

## First configuration

Review site identity, enabled languages, public and account themes, APP_URL, SMTP and game-server settings. Production instances should use HTTPS with APP_DEBUG=false.

KaevCMS contains functionality for:

- multilingual news and pages;
- navigation and theme management;
- player accounts and characters;
- administrator roles and auditing;
- optional modules and their migration lifecycle;
- notifications, system information and safe diagnostics.

Available sections depend on the installed release and current admin permissions.

## Game accounts

In KaevCMS 0.63.0, **Users → Game accounts** lists accounts from the selected login server, their CMS owners, characters and ownership history. Owners and administrators may link unassigned accounts or unlink existing assignments; auditors have read-only access. Direct transfer is prohibited: unlink and link separately to change the owner. These actions do not modify game passwords, characters, wallet balances or rewards. Unfinished deliveries or external writes may block changes.

User details include a wallet summary and linked game accounts with character counts. [Full rules and operation recovery](https://github.com/tkachikaev/KaevCMS/blob/main/docs/en/ADMINISTRATION.md#game-accounts).

## Social sign-in

See the **[social sign-in guide](/en/guide/social-auth)** to configure Google, Yandex ID, VK ID, Telegram, Discord and Facebook and learn how existing players link accounts. Each provider is configured and enabled independently.

## Languages

Russian and English are included. Use **[Language settings](/en/guide/languages)** to enable installed packs and select default and fallback languages. See **[How to add a language pack](/en/guide/language-pack)** for the file structure and activation steps.

## Mail and notifications

For email verification and password resets, configure SMTP using the **[Mail guide](/en/guide/mail)**. The [three delivery modes](/en/guide/mail-modes) are compared separately.


## Modules

See the separate **[Module catalog](/en/guide/modules)** for module descriptions, versions and pricing.

## Diagnostics

The administrator panel provides runtime and external database checks, queue and scheduler status and a downloadable diagnostic package. Check any report for confidential data before sharing it.

[Administration](https://github.com/tkachikaev/KaevCMS/blob/main/docs/en/ADMINISTRATION.md) · [Modules](https://github.com/tkachikaev/KaevCMS/blob/main/docs/en/MODULES.md) · [Daily Rewards](https://github.com/tkachikaev/KaevCMS/blob/main/docs/en/DAILY_REWARDS.md)

