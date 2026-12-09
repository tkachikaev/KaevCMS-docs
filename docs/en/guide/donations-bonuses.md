---
title: "Donations → Top-up bonuses"
description: "Configure percentage bonuses by top-up amount and currency."
---

# Top-up bonuses

Available in KaevCMS 0.64.0. Bonuses are disabled by default.

## Configure bonuses

1. Enable Donations and apply pending database updates under **Modules**.
2. Configure coin prices under **Donations → Currencies and prices**.
3. Open **Donations → Bonuses** and enable bonuses.
4. Add a threshold: select a currency, enter a positive minimum order amount and a whole bonus percentage from **1 to 100**.
5. Add or remove thresholds as needed and save.

Thresholds are separate for each currency. Duplicate amounts within the same currency are not allowed.

## Example

Assume one coin costs 10 RUB.

| Top-up from | Bonus | Coins for an order at this threshold |
| --- | --- | --- |
| 500 RUB | 10% | 50 + 5 = 55 |
| 1000 RUB | 15% | 100 + 15 = 115 |
| 2000 RUB | 20% | 200 + 40 = 240 |

An order below 500 RUB receives no bonus. For 1500 RUB the highest qualifying threshold is 1000 RUB: 150 purchased coins + 22 bonus coins = 172 coins. Fractional bonus coins are rounded down.

## How bonuses work

The highest qualifying threshold in the order currency applies to the order amount before fees. Percentages do not stack. The player sees the calculated bonus before payment; terms are fixed when the order is created. Changes to thresholds, prices or disabling bonuses do not change existing orders. Wallet coins are credited only after verified payment.

::: warning Upgrading
Apply the Donations database update first. Do not roll back application files alone to a version without bonus support: earlier handlers cannot honour existing bonus promises. Use a consistent file and database backup.
:::

[Donations](/en/guide/donations) · [Payment providers](/en/guide/donations-providers)
