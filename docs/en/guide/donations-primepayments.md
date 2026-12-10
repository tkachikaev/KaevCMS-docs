---
title: "Donations → Providers → PrimePayments"
description: "Connect PrimePayments to KaevCMS: merchant credentials, notifications, test invoices and payment verification."
---

# Connecting PrimePayments

PrimePayments uses your project's API v2. CMS creates invoices in the selected order currency and verifies payments through the API before crediting coins.

Requires **KaevCMS 0.64.1 / Donations 1.17.22**. Payments go to your merchant account; verified coins go to the player's CMS wallet.

::: warning Alpha
Disabled by default. Real merchant acceptance is not complete. Connection diagnostics and test payments are recommended, not mandatory for activation.
:::

## 1. Obtain merchant credentials

1. Sign in at [PrimePayments](https://primepayments.ru/) and create a project for your website domain.
2. Complete the required project details and moderation. Generate **Secret word 1** and **Secret word 2**.
3. Copy the project ID and both secret words. CMS does not need the payout key. The two words must be distinct.

## 2. Configure KaevCMS

1. Under **Modules**, enable Donations and apply pending module database updates.
2. Under **Donations → Currencies and prices**, set the price per coin. Supported order currencies: **RUB, USD, EUR, UAH**.
3. Open **Donations → Payment systems → PrimePayments** and enter the following credentials:

| CMS field | What to enter |
|---|---|
| **Project ID** | Project identifier from the PrimePayments dashboard. |
| **Secret word 1 (API)** | Signs API v2 requests. |
| **Secret word 2 (notifications)** | Verifies payment notification signatures. |

4. Select the currencies for which you have configured active prices and which your merchant accepts. Save settings, leaving player payments off while configuring the integration.

Secrets are encrypted. Blank saved secret fields retain their previous value. No donation-specific .env changes are required.

## 3. Configure notifications (webhook)

Copy **Notification address** from the provider card in KaevCMS, using the copy button. Example:

`https://your-domain.example/payments/primepayments/notify`

Replace the example domain with your actual public HTTPS domain.

Set the project's **status_url**. PrimePayments sends a POST notification. The URL domain must match the project configuration. Secret word 2 in CMS must match PrimePayments.

::: tip
A server notification is different from the player's return to the website. A successful browser redirect alone is not evidence of payment.
:::

## 4. Check the connection

1. Save merchant credentials before testing.
2. Click **Check connection** on the provider settings page.
3. CMS displays the project state (such as Active, Under moderation, In development or Blocked) and payment-method counts by currency. An API response does not imply the project can accept funds yet. If a currency is missing, check project payment methods.

This is a read-only API check, not a check of webhook delivery or a real payment.

## 5. Test a payment

1. Open the **Test payment** section.
2. Select a saved currency and enter **1–1000** of its units (default 10). The project minimum applies; the administrator's email is sent when creating a test invoice.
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

Make sure your site has public HTTPS, MySQL/MariaDB, production mode with debugging off, current Donations database schema, valid credentials and active prices. Turn on **Accept payments through PrimePayments** and save. If CMS cannot enable checkout, it displays the missing prerequisites. The connection check and test payment are not activation gates.

A small real player top-up is recommended to verify the order, currency, wallet credit and any [bonus](/en/guide/donations-bonuses). Turn off the provider to stop new purchases; existing payments can still be reconciled.

## Troubleshooting

- **Amount below project minimum:** use an allowed amount. An explicitly rejected creation is not a paid invoice.
- **Unknown creation outcome:** find the original invoice in PrimePayments. Use “Reconcile original invoice” with its original ID on the test card, or reconciliation in player order details. Do not create a duplicate.
- **Currency not confirmed:** manual recovery requires API confirmation of the original currency. Do not credit coins based on a screenshot or a different currency amount.
- **Lost checkout link:** use the original invoice in the PrimePayments dashboard; contact support if it cannot be located.

If a player's payment is uncertain, open its original order in Donations administration and reconcile it with the provider. Never create a duplicate invoice after a timeout. Refunds and disputes do not automatically debit previously credited wallet coins.

**Links:** [Project setup](https://primepayments.ru/doc/?page=project_create) · [API v2](https://primepayments.ru/doc/?page=api_v2) · [Notifications](https://primepayments.ru/doc/?page=accept_callback) · [All providers](/en/guide/donations-providers).
