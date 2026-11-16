---
title: "News Comments — moderation"
description: "Review, approve, reject, hide, restore and delete player comments."
---

# Moderate news comments

Open **Administration → News Comments → Moderation**. A badge beside the module in the administration menu shows the number of pending actions.

The page includes filters by **status**, **news article ID**, and **author ID**. You can also browse approved, rejected and hidden messages.

## Review new comments

When publishing is set to **After moderation**, new posts remain pending and other players cannot see them.

- **Approve** — publish the comment under the article.
- **Reject** — keep it unpublished.

Pending messages are never approved automatically. Moderation actions are recorded in the administration audit.

## Review proposed edits

When a player edits an approved comment under manual moderation, staff see the **currently published text** and the **proposed replacement** side by side.

- **Approve edit** — replace the published text and mark it **Edited**.
- **Reject edit** — discard only the proposed replacement, keeping the previous text and existing replies.

Until staff makes a decision, the **previously approved text** remains public.

## Hide, restore or delete

- **Hide** removes an approved comment from public view. Other players' replies stay visible; the reference to the hidden comment is displayed as unavailable.
- **Restore** publishes a previously hidden or rejected comment.
- **Delete permanently** removes **only the selected comment**, never someone else's replies, and asks for confirmation.

When nobody has replied to a deleted comment, its database row is removed. If replies reference it, its body is irreversibly erased and a **Comment deleted** placeholder remains. The placeholder cannot be replied to, and the deleted content cannot be recovered.

Players can delete their own comments using the same rule. **Permanently deleting a news article removes all its comments**.

## Staff permissions

**Owner** and **Administrator** may moderate and delete comments. **Editor** may approve, reject, hide and restore comments **only if the Owner enables Editor moderation**, but cannot delete. **Auditor** is read-only.

If another moderator already processed a message, or the author deleted it, stale moderation actions are rejected. The audit stores action metadata, not the full comment body.

::: info First-release scope
News Comments 1.0.0 does not include player reports, comment notifications or a public revision history.
:::

[News Comments overview](/en/guide/news-comments) · [Settings](/en/guide/news-comments-settings) · [Technical documentation](https://github.com/tkachikaev/KaevCMS/blob/main/modules/news-comments/docs/README.en.md).
