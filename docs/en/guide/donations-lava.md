---
title: "Donations → Providers → LAVA Business"
description: "Connect LAVA Business to KaevCMS: merchant credentials, notifications, test invoices and payment verification."
---

# Connecting LAVA Business

LAVA Business accepts payments through your own LAVA project. KaevCMS uses the Business API, not LAVA Wallet or LAVA.top.

Requires **KaevCMS 0.64.1 / Donations 1.17.22**. Payments go to your merchant account; verified coins go to the player's CMS wallet.

::: warning Alpha
Disabled by default. Real merchant acceptance is not complete. Connection diagnostics and test payments are recommended, not mandatory for activation.
:::

## 1. Obtain merchant credentials

1. Sign in or register at [LAVA](https://lava.ru/). Create a project for your website and submit it for moderation when required.
2. In the project settings, find its **ID** and secret-key section. Issue the payment API keys.
3. Copy the project secret and additional webhook key. Do not use a separate payout key.

## 2. Configure KaevCMS

1. Under **Modules**, enable Donations and apply pending module database updates.
2. Under **Donations → Currencies and prices**, set the price per coin. Supported order currencies: **RUB**.
3. Open **Donations → Payment systems → LAVA** and enter the following credentials:

| CMS field | What to enter |
|---|---|
| **Shop ID** | LAVA project identifier, not a wallet number. |
| **API secret key** | Primary key used to sign CMS API requests. |
| **Additional notification key** | Separate key used to verify incoming webhooks. |

4. Select the currencies for which you have configured active prices and which your merchant accepts. Save settings, leaving player payments off while configuring the integration.

Secrets are encrypted. Blank saved secret fields retain their previous value. No donation-specific .env changes are required.

## 3. Configure notifications (webhook)

Copy **Notification address** from the provider card in KaevCMS, using the copy button. Example:

`https://your-domain.example/payments/lava/notify`

Replace the example domain with your actual public HTTPS domain.

Set the copied HTTPS URL in the LAVA project's notification settings. The additional key must belong to the same project. Do not confuse notifications with the buyer's browser return.

::: tip
A server notification is different from the player's return to the website. A successful browser redirect alone is not evidence of payment.
:::

## 4. Check the connection

1. Save merchant credentials before testing.
2. Click **Check connection** on the provider settings page.
3. On success, CMS shows the connection confirmation and the number of tariff records returned. If tariffs are unavailable, check the project ID, main secret, project status and API access.

This is a read-only API check, not a check of webhook delivery or a real payment.

## 5. Test a payment

1. Open the **Test payment** section.
2. Enter **1–1000 RUB** (default 10 rubles).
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

Make sure your site has public HTTPS, MySQL/MariaDB, production mode with debugging off, current Donations database schema, valid credentials and active prices. Turn on **Accept payments through LAVA** and save. If CMS cannot enable checkout, it displays the missing prerequisites. The connection check and test payment are not activation gates.

A small real player top-up is recommended to verify the order, currency, wallet credit and any [bonus](/en/guide/donations-bonuses). Turn off the provider to stop new purchases; existing payments can still be reconciled.

## Troubleshooting

- **API connection confirmed, webhook missing:** check the notification URL and additional key, not the primary API secret.
- **No link / unknown creation outcome:** refresh the original invoice. If the API confirms it is open, CMS can restore its link within the order lifetime.
- **Invoice declined:** verify tariffs, amount limits and project status. Do not repeat an uncertain Create.
- **Refund:** confirmed refunds require review; previously credited coins are not automatically debited.

If a player's payment is uncertain, open its original order in Donations administration and reconcile it with the provider. Never create a duplicate invoice after a timeout. Refunds and disputes do not automatically debit previously credited wallet coins.

**Links:** [LAVA Business API](https://developer.lava.ru/) · [LAVA FAQ](https://lava.ru/faq) · [All providers](/en/guide/donations-providers).
