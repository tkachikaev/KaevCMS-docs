---
title: "Donations → Providers → Antilopay"
description: "Connect Antilopay to KaevCMS: merchant credentials, notifications, test invoices and payment verification."
---

# Connecting Antilopay

Antilopay uses RSA keys rather than a conventional API Key and API Secret pair. The CMS server needs PHP OpenSSL support.

Requires **KaevCMS 0.64.1 / Donations 1.17.22**. Payments go to your merchant account; verified coins go to the player's CMS wallet.

::: warning Alpha
Disabled by default. Real merchant acceptance is not complete. Connection diagnostics and test payments are recommended, not mandatory for activation.
:::

## 1. Obtain merchant credentials

1. Register at [Antilopay](https://antilopay.com/), open Projects, create a project for your website and submit it for moderation.
2. Find its **Project ID** and obtain the integration's **Secret ID**, private **Secret Key** and Antilopay public **Callback Key**. If credentials are not yet available, ask project support how to obtain them.
3. Store the private key securely. Signing requests and verifying notifications use different keys.

## 2. Configure KaevCMS

1. Under **Modules**, enable Donations and apply pending module database updates.
2. Under **Donations → Currencies and prices**, set the price per coin. Supported order currencies: **RUB**.
3. Open **Donations → Payment systems → Antilopay** and enter the following credentials:

| CMS field | What to enter |
|---|---|
| **Project ID** | Project identifier. |
| **Secret ID** | Identifier for the issued secret credentials. |
| **Secret Key (private RSA key)** | Private key used to sign CMS requests. |
| **Callback Key (Antilopay public RSA key)** | Antilopay's own public key for verifying notifications, not your personal public key. |

4. Select the currencies for which you have configured active prices and which your merchant accepts. Save settings, leaving player payments off while configuring the integration.

Secrets are encrypted. Blank saved secret fields retain their previous value. No donation-specific .env changes are required.

## 3. Configure notifications (webhook)

Copy **Notification address** from the provider card in KaevCMS, using the copy button. Example:

`https://your-domain.example/payments/antilopay/notify`

Replace the example domain with your actual public HTTPS domain.

Set the CMS HTTPS notification URL in the Antilopay project. KaevCMS generates success and failure browser return URLs for each order automatically. Do not put the private RSA key in Callback Key.

::: tip Key format
Paste complete RSA keys into the matching fields, either with PEM headers or as Base64 without headers. Blank fields preserve saved keys. Never publish the Secret Key.
:::

::: tip
A server notification is different from the player's return to the website. A successful browser redirect alone is not evidence of payment.
:::

## 4. Check the connection

1. Save merchant credentials before testing.
2. Click **Check connection** on the provider settings page.
3. Success confirms API access to the selected project. CMS signs the request with the private key; it does not create invoices or change balances. If denied, check Project ID, Secret ID, private key, permissions and OpenSSL.

This is a read-only API check, not a check of webhook delivery or a real payment.

## 5. Test a payment

1. Open the **Test payment** section.
2. Enter **1–1000 RUB** (default 10). The project minimum applies.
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

Make sure your site has public HTTPS, MySQL/MariaDB, production mode with debugging off, current Donations database schema, valid credentials and active prices. Turn on **Accept payments through Antilopay** and save. If CMS cannot enable checkout, it displays the missing prerequisites. The connection check and test payment are not activation gates.

A small real player top-up is recommended to verify the order, currency, wallet credit and any [bonus](/en/guide/donations-bonuses). Turn off the provider to stop new purchases; existing payments can still be reconciled.

## Troubleshooting

- **Connection check failed:** make sure the private RSA key is valid, Secret ID is correct and PHP OpenSSL works.
- **Notification not confirmed:** check the URL and the public Callback Key issued by Antilopay, not your own project key.
- **Unknown creation outcome:** refresh the original invoice by order/test reference. Do not issue a replacement.
- **Refund in progress:** wait for independent refund reconciliation; confirmed refunds require review. Outstanding payments protect project or Callback Key changes; same-project API credentials can be replaced only after access verification.

If a player's payment is uncertain, open its original order in Donations administration and reconcile it with the provider. Never create a duplicate invoice after a timeout. Refunds and disputes do not automatically debit previously credited wallet coins.

**Links:** [Antilopay website](https://antilopay.com/) · [API documentation](https://antilopay.com/api-docs) · [All providers](/en/guide/donations-providers).
