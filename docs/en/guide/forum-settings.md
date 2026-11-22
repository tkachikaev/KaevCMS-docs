---
title: "Configure the KaevCMS Forum"
description: "Forum settings: access rules, sections, moderators, activity, images and posting permissions."
---

# Configure the forum

Once the module is enabled, open **Administration → Modules → Forum → Settings**. Only the website **Owner** can change the global settings and moderator assignments. The forum's categories, sections and topic moderation are managed **on the forum itself**.

## 1. Access and link policy

Under **General**:

- **Forum access:** Open to everyone (guests can read public sections), or registered users only.
- **Allow links after:** optionally stop regular players from posting URLs during the first **0–3650 days** after registration. A value of **0** means links are allowed immediately.

Guests cannot create topics or replies. When the website requires email verification, players without verified email cannot post.

## 2. Categories and sections

Open **`/forum`** as Owner. Add categories, create sections, change their order and edit names and descriptions. Russian and English text is supported, with a Russian fallback when the English field is empty.

Every section has separate permissions:

| Action | Available audiences |
| --- | --- |
| **Read** | Everyone, registered accounts, or moderators/Owner |
| **Create topics** | Registered users, moderators/Owner, Owner only, or nobody |
| **Reply** | Registered users, moderators/Owner, Owner only, or nobody |

A user cannot be permitted to write in a section they cannot read. Removed categories and sections enter the **Trash** and can be restored by Owner.

::: tip Example
Keep **News and announcements** for Owner-only posts, open **Questions and help** for registered players, and use **Archive** to preserve older discussions as read-only.
:::

## 3. Assign moderators

Under **Moderators**, search for an existing website user by public name, email or exact ID and choose **Assign**.

Forum moderators can manage ordinary player topics, but they **do not receive CMS administration access**. The Owner may revoke the role at any time.

Topic controls on the forum include **Close/reopen**, **Pin/unpin**, **Move**, **Hide/show**, and **Delete/restore**. Moderators cannot use these controls to interfere with CMS staff or other moderators' protected posts.

## 4. Community settings

Under **Community**:

- **Activity table:** show or hide the recent posts, new topics, popular topics and my topics tabs on the forum home. Show **1–30** topics per tab (**10** by default).
- **Images in posts:** configure allowed HTTPS image hosts. The initial list includes iili.io, i.imgur.com, i.postimg.cc and i.ibb.co. Clearing the list disables embedded remote images.

The editor also supports **YouTube and Twitch** media. Uploaded images or video files are **not stored by KaevCMS**; the external service provides them.

## 5. Test access

Sign in as a regular player and check that only permitted sections are visible, topic and reply controls follow the section rules, and moderator actions are not available.

To clean up private edit history (retained for up to **30 days**) and old notifications on schedule, keep the normal KaevCMS scheduler running. A typical Cron job executes **`php artisan schedule:run`** every minute.

[Forum overview](/en/guide/forum) · [Forum appearance](/en/guide/forum-themes) · [Technical documentation](https://github.com/tkachikaev/KaevCMS/blob/forum/modules/forum/docs/README.en.md).
