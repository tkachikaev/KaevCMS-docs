---
title: "Donations → Providers → ENOT.io"
description: "Configure ENOT.io, check the connection and test payments."
---

# Connecting ENOT.io

Available since KaevCMS 0.64.0 (Donations 1.17.21).

::: warning Alpha
Real-payment acceptance is not complete. Leave the provider disabled until you have verified credentials, notifications and a controlled payment.
:::

## 1. Configure the shop

1. Create a shop at [ENOT.io](https://enot.io/) and complete merchant verification if required.
2. Under **Modules**, enable Donations and apply pending module database updates.
3. Under **Donations → Currencies and prices**, set the coin price for the currencies you intend to use: RUB, USD, EUR or UAH.
4. Open **Donations → Payment systems → ENOT.io**. Enter the **Shop ID**, **API secret key** and **Additional notification key** from the merchant account.
5. Copy the notification address displayed by KaevCMS into the shop's notification settings. Example: `https://your-domain.example/payments/enot/notify`. Use your own public HTTPS domain.
6. Select supported currencies and save. Leave **Accept payments through ENOT.io** off for now.

Saved secrets are encrypted. Never publish them.

## 2. Check the connection

Under **Testing**, click **Check connection** after saving. KaevCMS queries shop tariffs using saved credentials and reports available supported currencies. This creates no invoice and does not verify webhook delivery.

## 3. Test payment

1. Expand **Test payment**.
2. Enter an amount from **1 to 1000 RUB** (default 10 RUB) and create a test invoice.
3. Open checkout and, if you choose to pay, complete the transaction before the invoice expires (30 minutes).
4. Check the separate **API** and **Webhook** statuses. **Refresh status** checks the existing invoice without creating another.

::: warning Real money
This is a real merchant invoice, not Sandbox. Paid funds reach the merchant; no player wallet coins are credited, even when bonuses are enabled. API success alone does not prove webhook delivery.
:::

## 4. Enable payments

A public HTTPS website, production mode with debugging disabled, MySQL/MariaDB, current Donations database schema, valid credentials and active currency prices are required. Once tests are satisfactory, switch on **Accept payments through ENOT.io** and save. Check the payment availability shown by KaevCMS. Verify a small actual player top-up before inviting players to pay; check the order, currency and wallet credit (including any configured [bonus](/en/guide/donations-bonuses)).

## Troubleshooting

- **Connection failed:** check the shop ID, API key, enabled methods and HTTPS/API connectivity.
- **No webhook:** check the notification URL and additional notification key.
- **Paid order without coins:** open the order in Donations administration and use **Verify payment through ENOT**. CMS checks the invoice through the merchant API before any eligible credit. Do not credit based on a screenshot.
- **Unknown invoice creation:** reconcile the original order; if the API cannot locate it, contact ENOT support. Do not create another invoice for the same order.
- **Refund:** wallet coins are not automatically debited; pending credits require review.

Resolve outstanding invoices and pending credits before changing the shop. Turning the provider off stops new checkouts; signed confirmations of existing payments can still be processed.

[ENOT.io](https://enot.io/) · [API documentation](https://docs.enot.io/e/new/authentication) · [All providers](/en/guide/donations-providers)
