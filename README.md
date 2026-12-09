# KaevCMS — official website and docs

The bilingual documentation website for [KaevCMS](https://github.com/tkachikaev/KaevCMS), an MIT-licensed Laravel CMS for Lineage II game server websites.

**Site:** https://tkachikaev.github.io/KaevCMS-docs/.

## Included modules

KaevCMS 0.64.0 includes nine free bundled modules: **Forum** (0.10.0, shared website accounts, topics, replies, search, moderation, notifications and themes), Donations, Shop, Referrals, Promo Codes, Daily Rewards, News Comments, Voting (KTreon) and Support Tickets. The Forum module requires CMS 0.61.0 or later and is included in the published 0.64.0 release; no separate forum engine is needed.

- [Module catalog (RU)](https://tkachikaev.github.io/KaevCMS-docs/guide/modules.html) · [EN](https://tkachikaev.github.io/KaevCMS-docs/en/guide/modules.html)
- [Forum (RU)](https://tkachikaev.github.io/KaevCMS-docs/guide/forum.html) · [EN](https://tkachikaev.github.io/KaevCMS-docs/en/guide/forum.html)
- [Machine-readable documentation index](https://tkachikaev.github.io/KaevCMS-docs/llms.txt)

## Stack

VitePress 1.6.4 · Vue 3 · Markdown · GitHub Actions · GitHub Pages.

## Run locally

Requires Node.js 20+.

~~~bash
npm install
npm run docs:dev
npm run docs:build
npm run docs:preview
~~~

## Deploy

1. Open repository **Settings → Pages**.
2. Set **Build and deployment → Source → GitHub Actions**.
3. Push to the `main` branch or run the workflow manually.
4. Inspect the **Actions** tab for build/deployment status.

The VitePress base path is configured for /KaevCMS-docs/. If the repository name or public domain changes, update `base` and the favicon URL in `docs/.vitepress/config.mjs`.

## Structure

~~~text
docs/
├── index.md                   # Russian homepage
├── guide/                     # Russian articles
├── en/index.md                # English homepage
├── en/guide/                  # English articles
├── .vitepress/config.mjs      # navigation, languages, links, search
├── .vitepress/theme/          # design
└── public/brand/              # SVG mark
~~~

For a new article, add both RU and EN copies and update their corresponding sidebar entries in config.mjs. Check that all claims correspond to **released** KaevCMS behavior. Current documentation baseline: KaevCMS 0.64.0 ([release notes](https://github.com/tkachikaev/KaevCMS/releases/tag/0.64.0)). Later functionality must be reviewed against its own release.

## Reference material

- [Upstream Russian docs](https://github.com/tkachikaev/KaevCMS/tree/main/docs/ru)
- [Upstream English docs](https://github.com/tkachikaev/KaevCMS/tree/main/docs/en)
- [Releases](https://github.com/tkachikaev/KaevCMS/releases)
- [Issues](https://github.com/tkachikaev/KaevCMS/issues)

Avoid publishing .env, APP_KEY, actual credentials, private paths, or unredacted logs.

