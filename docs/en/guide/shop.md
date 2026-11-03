---
title: "Shop — KaevCMS"
description: "How the KaevCMS Shop works: game items, bundles, CMS wallet coins, sections and Web Inventory."
---

# Shop

<img src="https://raw.githubusercontent.com/tkachikaev/KaevCMS/1e3b2148f557421fcae6eb5c1151fbae82896512/modules/shop/assets/module.webp" width="72" height="72" alt="Shop module icon" />

The **Shop** lets players purchase game items using their KaevCMS wallet coins. A product can contain **one item or a bundle of several items for one price**.

After checkout, items arrive in **Web Inventory**. The player sends them to an in-game character separately. Shop purchases use CMS coins, **not direct real-money checkout**. Players can obtain coins through a configured provider in [Donations](/en/guide/donations).

::: info Availability
Shop **1.0.6** is included in the source code and requires **KaevCMS 0.57.0 or newer**. Check [published releases](https://github.com/tkachikaev/KaevCMS/releases) before installing: inclusion in `main` does not necessarily mean it is in the latest official release.
:::

## How the catalog works

Each game server has a separate catalog:

**Game server → Section → Product**

For example: *Interlude → Armor → Armor set*. There is no additional category level inside sections. Sections can be reordered, renamed and hidden.

Product cards show item icons, name, description, contents and the price in CMS coins. Names and descriptions can be entered in the site's enabled languages.

## Getting started

1. Under **Administration → Modules**, enable **Shop** and apply its migrations. Back up your database before updating.
2. Open **Shop** and select a game server.
3. Create your first section, for example **Weapons**, then add an item or bundle.
4. Check the item IDs, quantities, price and player-facing product card.
5. When ready, enable **Sales on this server** and **Accept shop purchases** in the Shop's general settings.

::: tip
Both sales switches start **off**. You can build and inspect the catalog first. Players can browse visible sections and products, but they cannot buy anything until sales are enabled.
:::

**[Step by step: create sections and products →](/en/guide/shop-products)**

## What players do

In the account area, a player:

1. Opens **Shop** and selects a game server and section.
2. Clicks **Buy** on a product.
3. Reviews the purchase contents, price and remaining coin balance, then confirms.
4. Receives the items in **Web Inventory**, where they can request delivery to a character.

**My purchases** retains the original names, price and contents, even if the administrator later edits or deletes a product. Players cannot purchase with an insufficient balance or a blocked wallet.

## Important details

- Hidden sections and products are not shown to players.
- Pausing sales **does not delete the catalog or purchase history**.
- Coins are debited and Web Inventory items granted as one operation, preventing duplicate charges on retries.
- **Refunds and manual re-delivery are not part of this module.** Test purchases on a separate installation before launching sales.
- Sending items into the game requires the [item delivery integration](/en/guide/reward-delivery).

[Create a product](/en/guide/shop-products) · [Donations](/en/guide/donations) · [Technical Shop documentation](https://github.com/tkachikaev/KaevCMS/blob/main/docs/en/SHOP.md).
