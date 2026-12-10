---
title: "Donations → Providers → Pally"
description: "Connect Pally to KaevCMS: merchant credentials, notifications, test invoices and payment verification."
---

# Connecting Pally

Pally (PayPalych) accepts payments through your own shop. USD and EUR availability depends on the individual shop.

Requires **KaevCMS 0.64.1 / Donations 1.17.22**. Payments go to your merchant account; verified coins go to the player's CMS wallet.

::: warning Alpha
Disabled by default. Real merchant acceptance is not complete. Connection diagnostics and test payments are recommended, not mandatory for activation.
:::

## 1. Obtain merchant credentials

1. Sign in at [Pally](https://pally.info/) and create a shop for your website. Complete shop verification if required.
2. Open the shop's settings and API integration. Copy the **Shop ID** and **API token** that provides access to invoices.
3. If notifications use a separate signature token, copy it too. Otherwise CMS uses the API token for signatures.

## 2. Configure KaevCMS

1. Under **Modules**, enable Donations and apply pending module database updates.
2. Under **Donations → Currencies and prices**, set the price per coin. Supported order currencies: **RUB, USD, EUR**.
3. Open **Donations → Payment systems → Pally** and enter the following credentials:

| CMS field | What to enter |
|---|---|
| **Shop ID** | Your shop's identifier. |
| **API token** | CMS access to invoice creation and lookup. |
| **Signature token (optional)** | Separate notification secret when configured by the merchant. |

4. Select the currencies for which you have configured active prices and which your merchant accepts. Save settings, leaving player payments off while configuring the integration.

Secrets are encrypted. Blank saved secret fields retain their previous value. No donation-specific .env changes are required.

## 3. Configure notifications (webhook)

Copy **Notification address** from the provider card in KaevCMS, using the copy button. Example:

`https://your-domain.example/payments/pally/notify`

Replace the example domain with your actual public HTTPS domain.

Pally uses separate fields for notifications and browser returns. Copy both URLs shown in CMS into the shop settings:

| Pally field | Path on your HTTPS domain |
|---|---|
| Result URL | `/payments/pally/notify` |
| Refund URL | `/payments/pally/notify` |
| Chargeback URL | `/payments/pally/notify` |
| Success URL | `/payments/pally/return` |
| Fail URL | `/payments/pally/return` |

Result, Refund and Chargeback receive server notifications. Success and Fail return the player to the site and do not prove payment. To stop using a separate signature token, select **Use the API token for signatures** when saving.

::: tip
A server notification is different from the player's return to the website. A successful browser redirect alone is not evidence of payment.
:::

## 4. Check the connection

1. Save merchant credentials before testing.
2. Click **Check connection** on the provider settings page.
3. Success confirms API access to the shop's invoice list. If access is denied, check the token, shop ID and allowed IP addresses in Pally. The check creates no invoice and does not change balances.

This is a read-only API check, not a check of webhook delivery or a real payment.

## 5. Test a payment

1. Open the **Test payment** section.
2. Select a currency and **1–1000** of its units (default 10), subject to the shop minimum.
3. Click **Create test invoice**. When the checkout link is available, click **Open payment** and, if desired, complete the transaction.
4. Return to the test card and click **Refresh status** to check the original invoice.
5. Check the two results separately:

| Result | Meaning |
|---|---|
| API | Status retrieved from the merchant API. |
| Webhook | Status received from a verified payment notification; a dash means no recorded notification. |

A confirmed API payment with no webhook does not establish that notification delivery works.

::: warning Real money
This is a real merchant invoice, not Sandbox. Paying it uses real funds. Administrator test invoices never create player orders or credit wallet coins or bonuses. Creating and paying a test is optional.
:::

## 6. Enable payments for players

Make sure your site has public HTTPS, MySQL/MariaDB, production mode with debugging off, current Donations database schema, valid credentials and active prices. Turn on **Accept payments through Pally** and save. If CMS cannot enable checkout, it displays the missing prerequisites. The connection check and test payment are not activation gates.

A small real player top-up is recommended to verify the order, currency, wallet credit and any [bonus](/en/guide/donations-bonuses). Turn off the provider to stop new purchases; existing payments can still be reconciled.

## Troubleshooting

- **API access denied:** check the token, shop and allowed IP list.
- **API confirmed payment but notification is missing:** check Result URL and signature token. Do not substitute Success URL for Result URL.
- **Unknown creation outcome / missing link:** locate the original bill in Pally, use “Reconcile original invoice” when available, or refresh its status.
- **Underpayment, overpayment, refund or dispute:** review the original transaction in the shop dashboard. Do not credit coins on unverified evidence.

If a player's payment is uncertain, open its original order in Donations administration and reconcile it with the provider. Never create a duplicate invoice after a timeout. Refunds and disputes do not automatically debit previously credited wallet coins.

**Links:** [Pally website](https://pally.info/) · [All providers](/en/guide/donations-providers).
