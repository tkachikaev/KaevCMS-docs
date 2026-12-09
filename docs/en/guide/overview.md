# About KaevCMS

**KaevCMS** is a **free, open-source CMS for Lineage 2 (Lineage II, L2) server websites**. It includes a public website, player account area and administration panel. The project is distributed under the **MIT license**, with source code and releases hosted on GitHub.

Built with **Laravel 13**, **Livewire 4**, **PHP 8.3+** and **MySQL/MariaDB**, KaevCMS connects to compatible game server databases but does not replace the game server itself.

## Capabilities

| Area | Features |
| --- | --- |
| Public website | News, pages, multilingual content, themes and navigation |
| Player account | Website account, linked game accounts, characters, avatars and web inventory |
| Game integration | Separate LoginServer/GameServer connections and [JSON Driver Builder (Beta)](/en/guide/driver-builder) |
| Administration | Content management, server configuration, users, access roles and diagnostics |
| [Modules](/en/guide/modules) | Built-in [forum](/en/guide/forum), donations, shop, referrals, promo codes, daily rewards, news comments, [KTreon voting](/en/guide/voting), support tickets |
| Operations | Notifications, audit logging, diagnostics and updates |

**Built-in forum:** Forum 0.10.0 is included in the published 0.63.0 release. It supports shared sign-in, topics, replies, search, moderation, notifications and its own themes. No separate forum engine is required. [Setup guide](/en/guide/forum).

**New (Beta):** administrators can configure drivers for MySQL/MariaDB Java builds and share profiles as JSON. [Learn how →](/en/guide/driver-builder)

Capabilities vary by **CMS version**, driver and game database schema. Not every game build supports every feature.

## Open source

The application is published under the **MIT license**.

- [Source repository](https://github.com/tkachikaev/KaevCMS)
- [Releases and downloads](https://github.com/tkachikaev/KaevCMS/releases)
- [Issues](https://github.com/tkachikaev/KaevCMS/issues)

## Next steps

1. Choose [Ubuntu / VPS](/en/guide/vds) or [shared hosting](/en/guide/shared-hosting).
2. Download the correct **full release**.
3. Set up an empty dedicated CMS database and finish the installation.
4. Configure game-server integrations.
5. Verify SMTP, background jobs, backups and HTTPS.

::: tip
This site is an accessible introduction. More advanced procedures link back to the technical documentation maintained with the KaevCMS source code.
:::

## Features in 0.63.0

Unified JSON driver engine, Lucera 2, aCis and L2J Server support, game account management with ownership history, Voting with KTreon and the improved forum editor. [Release 0.63.0](https://github.com/tkachikaev/KaevCMS/releases/tag/0.63.0).

## Features in 0.64.0

[ENOT.io (Alpha)](/en/guide/donations-enot), [top-up bonuses](/en/guide/donations-bonuses), [user Web Inventory administration](/en/guide/web-inventory), [public online API](/en/guide/server-online), optional verified TLS for external game databases and Laravel/Symfony security updates. [Release 0.64.0](https://github.com/tkachikaev/KaevCMS/releases/tag/0.64.0).
