---
title: "Shop — create products and bundles"
description: "Create a Shop section, a single-item product and a bundle in KaevCMS."
---

# Create a section and product

## 1. Choose a game server

Open **Administration → Shop**. Select your server using the server-name button at the top. Every GameServer has its own independent catalog and prices.

## 2. Create a section

1. Find the **New section** field in the left column.
2. Enter a name such as **Armor** and click **+**.
3. Optionally edit its name in the other enabled site languages.
4. Reorder sections using the drag handle or the keyboard arrow keys.

You can hide a section temporarily without deleting its products. Hidden sections are not available in the player shop.

## 3. Add a product

1. Select your section and click **Add product**.
2. In the side panel, under **What the player receives**, enter an **item ID** or search by name. The item name and icon are looked up automatically.
3. Enter the **quantity** and the **price in CMS coins**.
4. Check the name and optionally enter a description. Use the language tabs for multilingual websites.
5. Save and inspect the product card.

For a **single item**, the name is usually filled from the item catalog automatically. You can overwrite it with a custom name.

## 4. Create a bundle

Add more item rows to the product to sell **several items for one price**, for example armor, gloves and boots.

- Enter an ID and quantity for each item.
- **Give the bundle its own name**.
- One bundle can contain up to **100 distinct items**.

## 5. Test checkout

Open Shop as a test player. Check section navigation, item icons, bundle contents and prices. Enable **Sales on this server** and **Accept shop purchases** only after validating the whole flow.

Players pay in **CMS wallet coins**, and purchased items first arrive in **Web Inventory**, not directly in a character's bag.

::: warning Before selling to players
Test checkout and item delivery on a **separate test installation**. Never run schema-resetting integration tests against a production database.
:::

[About Shop](/en/guide/shop) · [Delivering items to characters](/en/guide/reward-delivery).
