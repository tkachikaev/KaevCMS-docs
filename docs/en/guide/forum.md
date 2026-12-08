---
title: "KaevCMS Forum — discussions with shared sign-in"
description: "Forum module for KaevCMS: player discussions, categories, topics, shared accounts, moderation and themes."
---

# Forum

<img src="https://raw.githubusercontent.com/tkachikaev/KaevCMS/main/modules/forum/assets/module.webp" alt="Forum module icon" width="72" height="72" />

The **KaevCMS Forum** is a fully featured discussion space for your game server community. Players can ask questions, share ideas, discuss announcements and help each other right on your website.

**One account for the website and forum.** Players already signed in to KaevCMS can use the forum immediately. **No separate registration, password or forum profile is required**: their existing website identity, public name and avatar are reused.


::: info Availability
Forum 0.10.0 is included in the [published KaevCMS 0.63.0 release](https://github.com/tkachikaev/KaevCMS/releases/tag/0.63.0) and requires CMS 0.61.0 or later. It is a free bundled module, not a separate forum engine.
:::

## Enable the forum

1. Sign in as the website **Owner** and open **Administration → Modules → Forum**.
2. Enable the module and apply any pending module database migrations.
3. The forum becomes available at **`/forum`** on your domain, with a link in the **player account area**.
4. Visit the forum and adjust the ready-made categories and sections as needed.
5. Use **Modules → Forum → Settings** for global rules, and **Themes → Forum themes** to choose its appearance.

There is **no separate forum server or user database**. Forum data lives in the main KaevCMS database, not in the Lineage II game database.

## Ready-made sections

The initial setup creates:

| Category | Sections |
| --- | --- |
| Information | News and announcements |
| Community | General discussion, Questions and help, Suggestions and ideas |
| Other | Archive |

By default, only the Owner can create topics under **News and announcements**; **Archive** is read-only.

The structure is just a starting point. The Owner can create, rename, reorder, move and delete categories and sections **directly on the forum page**. Re-enabling the module does not reset existing sections.

## What players can do

- **Create topics and replies** with website avatars and nicknames; quote other people.
- **Write formatted messages** using the rich-text editor: lists, quotes, emojis, links, images from approved websites and YouTube/Twitch media. Uploading arbitrary files and custom HTML is not supported.
- **Find conversations** using search, recent activity, new topics, popular discussions and personal topics.
- **Get notifications** about replies to their own topics, quotes and direct replies.
- **Edit or delete their posts**. Edits are labeled; moderation staff can access a private 30-day revision history.
- **Use the forum on mobile**, with light and dark theme support.

Moderators can pin, close, move, hide and restore discussions. Access to reading, starting topics and replying can be configured **per section**.

## What's new in Forum 0.10.0

Images from approved HTTPS hosts can now be inserted directly within message text, moved and resized while preserving their aspect ratio. Uploading files to the CMS server remains unsupported.

Search, pagination, section statistics and mobile navigation have improved. Search results refresh after posts are edited or deleted; hidden and deleted discussions are not exposed to unauthorized users.

## Shared website authentication

A player uses their existing KaevCMS session. Enabled website sign-in providers, such as Google or Telegram, work through the **normal website login**, not separate forum logins.

CMS **Owner** and **Administrator** accounts can post under their administrative identities. Appointed forum moderators use their player identities. When a browser has both sessions active, the author can be selected explicitly. A CMS Administrator does **not** automatically become the forum Owner or a forum moderator.

## More guides

- [**Forum settings**](/en/guide/forum-settings) — categories, permissions, moderators and posting policies.
- [**Forum themes**](/en/guide/forum-themes) — choosing an appearance or creating one.

[Technical module documentation](https://github.com/tkachikaev/KaevCMS/blob/0.63.0/modules/forum/docs/README.en.md) · [Forum source code](https://github.com/tkachikaev/KaevCMS/tree/main/modules/forum).
