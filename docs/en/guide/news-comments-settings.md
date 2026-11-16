---
title: "News Comments — settings"
description: "Configure publishing, player editing, limits, staff permissions and article rules."
---

# Configure News Comments

Open **Administration → News Comments → Settings**. Only the site **Owner** can change these settings. Administrators and Auditors have read-only access to settings.

## 1. Enable comments and choose publishing

**Enable news comments** controls whether players can discuss published articles. It is **off by default**.

Choose a publishing mode:

- **After moderation** (default) — new posts are visible only to the author until staff approves them. Pending posts do not automatically expire or publish.
- **Automatic** — posts become visible to everyone immediately after submission.

## 2. Allow players to edit

**Allow users to edit their comments** is **on by default**.

With automatic publishing, an edit becomes visible immediately. The same comment cannot be edited again for **five minutes**.

With manual moderation, editing an already approved comment submits a proposed revision. The **previous public text remains visible**; only the author and moderators see the replacement until approval. Staff approval publishes the replacement with an **Edited** label; rejection leaves the original unchanged. Another edit is blocked while review is pending.

## 3. Anti-spam limits

Four settings protect discussions:

| Setting | Default | Allowed range |
| --- | ---: | ---: |
| New comments per player across all articles over 24 hours | 20 | 1–200 |
| New comments per player per article over 24 hours | 5 | 1–100 |
| Minimum delay between submissions | 60 seconds | 0–3600 seconds |
| Maximum comment length | 2,000 characters | 100–10,000 characters |

The module counts a **rolling 24-hour window**, not calendar days. Deleting a comment **does not give back** the submission quota. Editing does not use up a new-comment quota. Rapid duplicate submissions are also checked.

## 4. Moderation permissions

**Allow Editors to moderate** starts disabled.

| Role | Permissions |
| --- | --- |
| **Owner** | Settings, per-article policies, moderation and deletion |
| **Administrator** | Moderation and deletion; read-only settings |
| **Editor** | Approve, reject, hide and restore only when enabled by Owner |
| **Auditor** | Read-only |

Even with moderation access, Editors **cannot permanently delete** comments or change settings.

## 5. Enable or disable individual news discussions

Open the **News** tab and find the article. Choose:

- **Inherit** — follow the normal global policy.
- **Allow** — enable comments for this article when comments are globally enabled.
- **Deny** — turn comments off for this article.

A per-article Allow **never overrides** the global disabled state. Discussions appear only beneath **published** news articles.

## Scheduled maintenance

The module uses the existing KaevCMS scheduler. Configure the hosting Cron job to run:

```text
php artisan schedule:run
```

**Every minute.** The module automatically cleans up submission-event records older than **48 hours**. Delayed Cron cleanup does not affect quota enforcement based on the last 24 hours.

[News Comments overview](/en/guide/news-comments) · [Moderation](/en/guide/news-comments-moderation).
