---
title: "Donations → Providers → BetaTransfer"
description: "Configure BetaTransfer, check the connection and test payments in KaevCMS."
---

# Connecting BetaTransfer

Requires KaevCMS 0.64.1 (Donations 1.17.22).

::: warning Alpha
Disabled by default. Real merchant acceptance has not been completed. Connection checks and test payments are recommended but optional.
:::

## 1. Configure the provider

1. Enable Donations under **Modules** and apply pending module database updates.
2. Set coin prices under **Donations → Currencies and prices**. Order currencies: **CMS fiat registry currencies supported by your merchant**.
3. Open **Donations → Payment systems → BetaTransfer**. Enter API Key and API Secret. The key must permit account information requests.
4. Copy the notification URL shown by KaevCMS into the merchant dashboard, using your own public HTTPS domain: `https://your-domain.example/payments/betatransfer/notify`.
5. Select supported currencies and save.

## 2. Check the connection and test payment

Under **Testing**, use **Check connection** after saving. Connection check reports account status and available order currencies when payment methods are returned. Test: up to 1000 units of the selected currency. Merchant balance does not prove the order amount; ambiguous payments require review. Same-token secret replacement requires verified access. A connection check does not prove webhook delivery.

Create a test invoice if needed and open its payment link. Check **API** and **Webhook** separately; refresh the original invoice status.

::: warning Real money
This is a real merchant invoice, not Sandbox. Test payments never create player orders or credit wallet coins or bonuses.
:::

## 3. Enable payments

A public HTTPS website, production mode with debugging off, MySQL/MariaDB, current Donations schema, valid credentials and active currency prices are required. Switch on **Accept payments** and save. No mandatory test payment or .env changes are required.

## Troubleshooting

- Check credentials, enabled currencies, coin prices and the notification URL.
- For a paid or uncertain invoice, open the original order and use reconciliation. Do not create another invoice after a timeout.
- Resolve outstanding invoices before changing merchant credentials. Disabling the provider stops new checkout, not verification of previous payments.
- Refunds and disputes do not automatically debit wallet coins; uncertain credits require review.

[Provider reference](https://docs.betatransfer.io/) · [All providers](/en/guide/donations-providers)
