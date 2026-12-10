---
title: "Donations — wallet top-ups"
description: "KaevCMS wallet coins, payment providers and exchanging coins for game items."
---

# Donations

The **Donations** module lets players top up their KaevCMS wallet through configured payment providers. Coins are credited **only after payment verification**.

Coins can also be exchanged for game items through **Web Inventory**.

## Getting started

1. Enable **Donations** in the administration panel.
2. Set the coin price under **Currencies and prices**.
3. Apply pending Donations database updates and configure your provider under **Payment systems**. Optionally follow its test guide.
4. A controlled payment is recommended before opening checkout to players.

## [Payment providers](/en/guide/donations-providers)

- **[YooMoney](/en/guide/donations-yoomoney)** — wallet credentials and notification setup.
- **[FreeKassa](/en/guide/donations-freekassa)** — shop setup, Test and Live modes.
- **[PayPal](/en/guide/donations-paypal)** — PayPal Business and Sandbox testing.
- **[ENOT.io](/en/guide/donations-enot)** — shop credentials, connection check and real test invoices.
- **[LAVA Business](/en/guide/donations-lava)** — RUB.
- **[PrimePayments](/en/guide/donations-primepayments)** — RUB, USD, EUR, UAH.
- **[Pally](/en/guide/donations-pally)** — RUB, USD, EUR.
- **[Antilopay](/en/guide/donations-antilopay)** — RUB.
- **[BetaTransfer](/en/guide/donations-betatransfer)** — merchant-supported CMS currencies.

::: info
YooMoney, FreeKassa, PayPal and ENOT.io are available in 0.64.0. The five additional providers require 0.64.1 (Donations 1.17.22); use them after installing that version and applying the module update. A controlled payment is recommended for Alpha integrations, not a mandatory activation gate.
:::

## [Top-up bonuses](/en/guide/donations-bonuses)

Configure percentage thresholds per currency. The bonus is fixed when an order is created and credited only after verified payment.

## [Exchange coins for game items](/en/guide/donations-exchange)

Under **Transfer coins to game**, configure the in-game item and amount awarded for one CMS coin on each GameServer.

Exchanged items arrive in **Web Inventory** first. Players can then deliver them to a character through the [reward queue](/en/guide/reward-delivery).

[Coin exchange setup](/en/guide/donations-exchange) · [Technical Donations documentation](https://github.com/tkachikaev/KaevCMS/blob/main/docs/en/DONATIONS.md).
