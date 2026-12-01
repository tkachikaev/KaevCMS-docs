---
title: "KaevCMS Forum themes"
description: "Choose a built-in forum theme or create a custom CSS-only theme for KaevCMS."
---

# Forum themes

The forum supports **its own appearance themes**. Changing the forum theme changes the discussion pages without changing the rest of the website or the player account area.

After enabling the module, an additional item appears under **Administration → Themes → Forum themes**. It lists installed themes, previews and their activation status.

## Change the theme

1. Open **Administration → Themes → Forum themes**.
2. Review the available designs and their previews.
3. Select **Activate** for the theme you want.
4. Open **`/forum`** to check the appearance on desktop and mobile.

KaevCMS includes two ready-made forum themes:

- **Frost** (`kaev-frost`) — a cool blue-gray look and the default theme.
- **Classic** (`kaev-classic`) — a warmer look inspired by the classic KaevCMS player account design.

Both support light and dark modes.

## Add your own design

Starting with KaevCMS 0.63.0, custom themes live outside the document root in **`storage/app/forum-themes/<slug>/`**. Bundled Frost and Classic (both 1.0.0) remain in `public/forum-themes/`.

Copy a bundled theme folder into the private directory under a new unique name, edit `theme.css` and `theme.json`, and optionally add a preview. Ensure the application can read the files. After upgrading, verify the old custom theme is present in the new directory and restore it from a backup if needed. Do not overwrite bundled themes.

::: info
A forum theme is **CSS and metadata only**: it cannot execute PHP or provide arbitrary server-side templates. Remote CSS imports and external asset URLs are restricted.
:::

**Owner** and **Administrator** can switch themes. **Auditor** has read-only access.

[Forum overview](/en/guide/forum) · [Forum settings](/en/guide/forum-settings) · [Theme source folders](https://github.com/tkachikaev/KaevCMS/tree/0.63.0/public/forum-themes).
