---
title: "News Comments — KaevCMS"
description: "Discuss published Lineage II news with replies, comment editing and moderation in KaevCMS."
---

# News Comments

<img src="https://raw.githubusercontent.com/tkachikaev/KaevCMS/d9968cd222e17d3ae62486a287fc435a971b035c/modules/news-comments/assets/module.webp" width="72" height="72" alt="News Comments module icon" />

**News Comments** is a free KaevCMS module that adds discussions below published news articles. Players can post, reply to others, edit and delete their own comments. The owner decides whether messages appear immediately or must first be reviewed by staff.

**Module version:** 1.0.0 · **Requires KaevCMS:** 0.59.0 or later. Included in the [official 0.59.0 release](https://github.com/tkachikaev/KaevCMS/releases/tag/0.59.0).

Comments are stored in the **main KaevCMS database**. No game server database connection is required.

## What players see

1. A player opens a published news article and reads the discussion.
2. Selecting **Reply** on a message sets a **Replying to @name** target in the shared comment form below the thread. The target can be cleared to write a separate comment.
3. The player submits the comment. It either appears immediately or waits for approval, depending on the site settings.
4. Players can edit or delete their own approved comments when permitted by the owner.

**Replies use one flat feed rather than nested threads.** Each reply identifies who it addresses; the reference takes readers to the original comment, even if it is on another page.

Guests can read published comments but need a website account to post. If the site requires email verification, players must confirm their email first.

## Enable the module

1. Back up the KaevCMS database before upgrading.
2. Open **Administration → Modules**, and enable **News Comments**. Normal installation applies its migrations.
3. Open **News Comments** in the administration menu.
4. Under **Settings**, choose moderation, limits and staff permissions.
5. Turn on **Enable news comments** and save.

::: tip
The module starts with comments **disabled** even after it is installed. Configure it before opening discussions. The **News** tab lets you allow or deny discussion for a particular article.
:::

## Available settings

- **Publishing:** publish immediately or hold posts for moderation.
- **Editing:** allow or prevent players from editing their own messages.
- **Anti-spam:** rolling 24-hour limits, per-article limits, submission delay and maximum text length.
- **Staff permissions:** optionally let Editors moderate comments.
- **Per-article rules:** inherit the global policy, explicitly allow or deny comments. Global disable always takes precedence.

**[Configure News Comments →](/en/guide/news-comments-settings)**

## Moderation and deletion

The **Moderation** tab combines pending new messages and proposed edits. Staff can approve, reject, hide and restore comments.

Deleting one comment **does not delete anyone else's replies**. If another message references it, a **Comment deleted** placeholder remains. Deleting the entire news article permanently removes its comments.

**[How to moderate comments →](/en/guide/news-comments-moderation)**

## Comments do not appear?

Make sure the module and its global comment switch are enabled, the article is published and its per-article policy does not deny comments.

The built-in **default** and **kaev-aurelia** themes already include the extension point. Custom news templates must include the same slot immediately after the article body:

```blade
@include('news.extensions', ['news' => $news])
```

Without this slot, the module may be enabled but **the news page won't show the discussion**.

[Settings](/en/guide/news-comments-settings) · [Moderation](/en/guide/news-comments-moderation) · [Technical documentation on GitHub](https://github.com/tkachikaev/KaevCMS/blob/main/modules/news-comments/docs/README.en.md).
