# KaevCMS modules

**Choose a module in the left-hand tree.** Click its name for the overview or the arrow to expand its documentation. The cards below provide an alternative way to browse.

Modules add features to your website and player accounts. These **eight KaevCMS modules** are included with the project. Each module is free and available in the official repository.

## Module documentation

- **[Donations](/en/guide/donations)** — [Providers](/en/guide/donations-providers) → [YooMoney](/en/guide/donations-yoomoney), [coin exchange](/en/guide/donations-exchange).
- **[Shop](/en/guide/shop)** — [create sections and products](/en/guide/shop-products).
- **[Referrals](/en/guide/referrals)** — [configure level rewards](/en/guide/referrals-rewards).
- **[Promo Codes](/en/guide/promo-codes)** — [create a code](/en/guide/promo-codes-create).
- **[Daily Rewards](/en/guide/daily-rewards)** — [create a calendar](/en/guide/daily-rewards-calendar).
- **[Forum](/en/guide/forum)** — [sections and settings](/en/guide/forum-settings), [forum themes](/en/guide/forum-themes). **Development branch forum, CMS 0.61.0+.**
- **[News Comments](/en/guide/news-comments)** — [settings](/en/guide/news-comments-settings) and [moderation](/en/guide/news-comments-moderation).
- **[Support Tickets](/en/guide/support-tickets)** — [settings](/en/guide/support-tickets-settings) and [managing requests](/en/guide/support-tickets-requests).

::: info Forum availability
**Forum 0.10.0** is currently in the separate [`forum` branch](https://github.com/tkachikaev/KaevCMS/tree/forum) and requires **KaevCMS 0.61.0+**. It is **not** part of the published **0.59.0** release. The other listed modules are included in published versions; check [KaevCMS releases](https://github.com/tkachikaev/KaevCMS/releases).
:::

## Module catalog

<ModuleCatalog lang="en" />

## How do I enable a module?

1. Sign in to the administration panel as the site owner.
2. Open **Modules**.
3. Select a module, enable it and adjust its settings.
4. For Shop and reward modules, configure the game server, Web Inventory and relevant enable switches. Referrals also needs a running Cron scheduler. For delivery to characters, follow **[Delivering items to the game](/en/guide/reward-delivery)**.

::: info What does “Free” mean?
No separate license fee is charged for these modules. External payment provider fees (for example, YooMoney transaction fees) may apply. Delivering items from Web Inventory to an in-game character depends on the game-side integration.
:::

## Detailed documentation

- [Donations — payments and coin exchange](https://github.com/tkachikaev/KaevCMS/blob/main/docs/en/DONATIONS.md)
- [Promo Codes — module source](https://github.com/tkachikaev/KaevCMS/tree/main/modules/promo-codes)
- [Daily Rewards — daily gifts](https://github.com/tkachikaev/KaevCMS/blob/main/docs/en/DAILY_REWARDS.md)
- [Support Tickets — player support](https://github.com/tkachikaev/KaevCMS/blob/main/modules/support-tickets/docs/README.en.md)
- [Forum — technical guide in forum branch](https://github.com/tkachikaev/KaevCMS/blob/forum/modules/forum/docs/README.en.md)
- [News Comments — administrator guide](https://github.com/tkachikaev/KaevCMS/blob/main/modules/news-comments/docs/README.en.md)
- [Shop — technical module documentation](https://github.com/tkachikaev/KaevCMS/blob/main/docs/en/SHOP.md)
- [Referrals — technical module documentation](https://github.com/tkachikaev/KaevCMS/blob/main/docs/en/REFERRALS.md)

[Download KaevCMS](https://github.com/tkachikaev/KaevCMS/releases) · [Module source code](https://github.com/tkachikaev/KaevCMS/tree/main/modules)
