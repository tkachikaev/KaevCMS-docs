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

In KaevCMS 0.63.0, open **Users → Game accounts** and select a LoginServer. The catalogue reads accounts directly from the game database, including those created outside the CMS. Search matches the beginning of a login; the ownership filter shows all, linked or unlinked accounts.

The Details page shows the CMS owner, available account information and characters across associated worlds, including avatars, classes, levels and online status. Unavailable character counts are shown as a dash, not zero. The administrator's user profile displays wallet balance/status, linked accounts, chronicles and character counts; Details opens the game account page.

### Link and unlink accounts

1. Find the account in the catalogue and open its details.
2. For a free account, select the link action, search for the CMS user by name/email prefix or ID, select an associated GameServer, enter a reason and confirm.
3. For an existing link, select unlink, enter a reason and confirm.
4. To change the owner, unlink and then link separately. Direct transfer is unavailable.

The Owner and Administrator may perform these operations; the Auditor has read-only access. Ownership history records previous/new owners, the administrator, date and reason independently of ordinary audit cleanup. After upgrading, the current link becomes the initial recorded state; unknown earlier dates cannot be restored.

::: warning Security
Linking does not change game passwords, characters, payments, wallets, rewards or Web Inventory. A previous owner may know the game password. Old voting invitations become invalid and accounts with changed ownership history do not qualify for new referral achievements. Pending reward deliveries, password changes, character rescue and uncertain external writes block ownership changes. Do not manually clear these protections.
:::

Linking requires a verifiable game account, a unique login index and compatible login comparison rules. When an external account has been deleted or the LoginServer is unavailable, an exact local link may be removed, but a new link cannot be created without verification. If Voting was previously installed, apply its migrations first.

For HTTP 429, wait for the rate-limit interval to expire: catalogue reads, owner lookup and saves have separate limits. Follow the [technical administration rules](https://github.com/tkachikaev/KaevCMS/blob/0.63.0/docs/en/ADMINISTRATION.md#game-accounts) for uncertain writes and reward queue recovery.

## User Web Inventory

[Manage user items](/en/guide/web-inventory): search by name or ID, grant and withdraw quantities and review operation history. This does not write directly to the game database.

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

