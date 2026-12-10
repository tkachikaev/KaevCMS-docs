---
title: "Donations → Payment providers"
description: "Connect nine payment providers to KaevCMS."
---

# Donations → Providers

A **provider** processes a player's purchase of KaevCMS wallet coins. Coins are credited after the payment is verified.

## Connect a provider

1. Enable **Donations** and set coin prices under **Currencies and prices**.
2. Open **Donations → Payment systems**, select a provider and click **Configure**.
3. Copy the **Notification address** (the **Copy** button) into the provider's account, then enter the credentials.
4. Save the credentials, optionally follow the provider-specific test guide, and switch on **Accept payments**.

Switching a provider on is the only switch you need: KaevCMS opens payments to players when the site is ready, otherwise it says what is missing. Each provider is switched on and off independently, so you can run one or several at once. To stop all new checkouts, turn off each provider; retain existing orders for reconciliation.

## The Test window

**Test** opens a window with a live result: a spinner while KaevCMS waits for the provider, then a green tick or a red cross. The result is stored on the server and stays until the next test, even if you close the window or the provider sends you back to the site. If no currency is selected, the window asks you to select one. FreeKassa test mode and PayPal Sandbox never credit coins and are never shown to players.

ENOT.io, LAVA, PrimePayments, Pally, Antilopay and BetaTransfer have a separate **Check connection** and real administrator test invoices (not Sandbox). API and Webhook statuses are independent. Test invoices never credit coins.

## Choose a guide

- **[YooMoney](/en/guide/donations-yoomoney)** — wallet number, notification secret and callback test.
- **[FreeKassa](/en/guide/donations-freekassa)** — shop ID, two secrets, test checkout and Live activation.
- **[PayPal](/en/guide/donations-paypal)** — PayPal Business, Client ID, webhooks and Sandbox checkout.
- **[ENOT.io](/en/guide/donations-enot)** — shop keys, connection check, real test payment and reconciliation.
- **[LAVA Business](/en/guide/donations-lava)** — RUB.
- **[PrimePayments](/en/guide/donations-primepayments)** — RUB, USD, EUR, UAH.
- **[Pally](/en/guide/donations-pally)** — RUB, USD, EUR.
- **[Antilopay](/en/guide/donations-antilopay)** — RUB.
- **[BetaTransfer](/en/guide/donations-betatransfer)** — merchant-supported CMS currencies.

::: warning
YooMoney, FreeKassa, PayPal and ENOT.io are available in 0.64.0. The five additional providers require 0.64.1 (Donations 1.17.22); use them after installing that version and applying the module update. For Alpha integrations, verify settings and notifications. A controlled live transaction is recommended but is not a mandatory activation gate.
:::

[Back to Donations](/en/guide/donations).
