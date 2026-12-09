---
title: "User Web Inventory"
description: "Search, grant and withdraw user Web Inventory items."
---

# Managing Web Inventory

KaevCMS 0.64.0 lets administrators manage user Web Inventory without writing to the game database.

## Open an inventory

Go to **Users**, open the user's details and select **Web Inventory**. Choose a GameServer and filter by item status. The owner and administrators can modify items; auditors can view them only.

## Grant items

1. Click **Add**.
2. Search by item name or ID. Select the item from the results; its icon is shown when available. Custom IDs can be used if the catalog does not contain the item.
3. Enter a positive whole quantity and click **Grant**.

The item appears in the player's Web Inventory as a separate grant. This is not a direct delivery to the character and does not change the wallet.

## Withdraw items

1. Select an available item and open withdrawal.
2. Enter a whole quantity up to the available amount. A reason is optional.
3. Confirm withdrawal and submit.

Partial withdrawal closes the original position and creates a new position with the remainder. Complete withdrawal leaves no remainder. Reserved and already transferred items cannot be withdrawn. Original grants and delivery history are retained.

## Operation history

Open the inventory history to review administrative grants and withdrawals. If the quantity changed after you opened the form, reload the inventory before retrying. Do not edit reward or delivery records directly in the database.

To send an item from Web Inventory to a character, the player uses [item delivery](/en/guide/reward-delivery). That feature requires the reward queue and a game-side handler.
