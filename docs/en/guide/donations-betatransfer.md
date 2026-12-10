---
title: "Donations → Providers → BetaTransfer"
description: "Connect BetaTransfer to KaevCMS: merchant credentials, notifications, test invoices and payment verification."
---

# Connecting BetaTransfer

BetaTransfer processes payments through your merchant account API. CMS supports order currencies from its registry, but actual currencies and payment methods depend on your BetaTransfer account.

Requires **KaevCMS 0.64.1 / Donations 1.17.22**. Payments go to your merchant account; verified coins go to the player's CMS wallet.

::: warning Alpha
Disabled by default. Real merchant acceptance is not complete. Connection diagnostics and test payments are recommended, not mandatory for activation.
:::

## 1. Obtain merchant credentials

1. Open [BetaTransfer](https://betatransfer.io/) and obtain a merchant account for your website. Complete onboarding and account verification requirements.
2. Obtain **API Key** and **API Secret** in the merchant's API settings. The key must permit account information requests and invoice operations.
3. Check order currencies and minimum amounts in the merchant dashboard. Do not select a currency solely because it is used for the merchant balance.

## 2. Configure KaevCMS

1. Under **Modules**, enable Donations and apply pending module database updates.
2. Under **Donations → Currencies and prices**, set the price per coin. Supported order currencies: **currencies from the CMS registry supported by your merchant**.
3. Open **Donations → Payment systems → BetaTransfer** and enter the following credentials:

| CMS field | What to enter |
|---|---|
| **API Key** | Merchant access token; account information access is required. |
| **API Secret** | Secret used to sign requests and verify notifications. |

4. Select the currencies for which you have configured active prices and which your merchant accepts. Save settings, leaving player payments off while configuring the integration.

Secrets are encrypted. Blank saved secret fields retain their previous value. No donation-specific .env changes are required.

## 3. Configure notifications (webhook)

Copy **Notification address** from the provider card in KaevCMS, using the copy button. Example:

`https://your-domain.example/payments/betatransfer/notify`

Replace the example domain with your actual public HTTPS domain.

Use the CMS HTTPS payment notification URL wherever the merchant configuration requires the callback URL. CMS verifies the notification signature and independently checks the invoice through the API. Merchant balance currency and amount do not prove the original order amount.

::: tip
A server notification is different from the player's return to the website. A successful browser redirect alone is not evidence of payment.
:::

## 4. Check the connection

1. Save merchant credentials before testing.
2. Click **Check connection** on the provider settings page.
3. Open **Connection check**. A successful response confirms the account is not locked and, when payment methods are returned, displays **Order currencies reported by API**. If account access works but currencies cannot be retrieved, check the BetaTransfer dashboard: this does not confirm all currencies. Review any account or withdrawal lock warnings separately. Diagnostics do not display the balance.

This is a read-only API check, not a check of webhook delivery or a real payment.

## 5. Test a payment

1. Open the **Test payment** section.
2. Select a saved currency and a positive amount **up to 1000** of its units. Respect currency precision (for example, JPY has no fractional units) and merchant minimums. The form defaults to 10.
3. Click **Create test invoice**. When the checkout link is available, click **Open payment** and, if desired, complete the transaction.
4. Return to the test card and click **Check payment** to check the original invoice.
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

Make sure your site has public HTTPS, MySQL/MariaDB, production mode with debugging off, current Donations database schema, valid credentials and active prices. Turn on **Accept payments** and save. If CMS cannot enable checkout, it displays the missing prerequisites. The connection check and test payment are not activation gates.

A small real player top-up is recommended to verify the order, currency, wallet credit and any [bonus](/en/guide/donations-bonuses). Turn off the provider to stop new purchases; existing payments can still be reconciled.

## Troubleshooting

- **API request rejected:** verify API Key, API Secret and account information access.
- **Account or withdrawals locked:** contact BetaTransfer; successful API authorization does not remove merchant restrictions.
- **Currencies unavailable:** compare CMS settings with order currencies in the dashboard, not settlement balance currency.
- **No safe link / unknown Create outcome:** use “Check payment” for the original invoice. Do not create a duplicate.
- **Review required:** partial, excess or ambiguous amounts and legacy API responses without an original order reference require manual review. Unresolved invoices protect credential changes; same-token secret replacement requires verified access.

If a player's payment is uncertain, open its original order in Donations administration and reconcile it with the provider. Never create a duplicate invoice after a timeout. Refunds and disputes do not automatically debit previously credited wallet coins.

**Links:** [BetaTransfer website](https://betatransfer.io/) · [API documentation](https://docs.betatransfer.io/) · [All providers](/en/guide/donations-providers).
