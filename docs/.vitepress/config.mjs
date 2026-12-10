import { defineConfig } from 'vitepress'
import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { releases } from './releases.generated.mjs'

const source = 'https://github.com/tkachikaev/KaevCMS'
const docsRepo = 'https://github.com/tkachikaev/KaevCMS-docs'
const siteUrl = 'https://tkachikaev.github.io/KaevCMS-docs/'
const issueTracker = source + '/issues/'
const telegramGroup = 'https://t.me/KaevCMSGroup'
const telegramIcon = readFileSync(resolve('docs/public/images/social/telegram.svg'), 'utf8')
const issueIcon = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" style="fill:none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20v-9" /><path d="M14 7a4 4 0 0 1 4 4v3a6 6 0 0 1-12 0v-3a4 4 0 0 1 4-4z" /><path d="M14.12 3.88 16 2" /><path d="M21 21a4 4 0 0 0-3.81-4" /><path d="M21 5a4 4 0 0 1-3.55 3.97" /><path d="M22 13h-4" /><path d="M3 21a4 4 0 0 1 3.81-4" /><path d="M3 5a4 4 0 0 0 3.55 3.97" /><path d="M6 13H2" /><path d="m8 2 1.88 1.88" /><path d="M9 7.13V6a3 3 0 1 1 6 0v1.13" /></svg>'
const releaseLabel = r => `${r.tag} (${r.date.slice(8, 10)}.${r.date.slice(5, 7)}.${r.date.slice(0, 4)})`
const ruReleaseSidebar=[{text:'Версии KaevCMS',items:[{text:'Все релизы',link:'/releases/'},...releases.map(r=>({text:releaseLabel(r),link:'/releases/'+r.slug}))]}]
const enReleaseSidebar=[{text:'KaevCMS versions',items:[{text:'All releases',link:'/en/releases/'},...releases.map(r=>({text:releaseLabel(r),link:'/en/releases/'+r.slug}))]}]
const ruSidebar = [
  {
    "text": "Документация",
    "link": "/guide/",
    "collapsed": false,
    "items": [
      {
        "text": "Начало",
        "link": "/guide/",
        "collapsed": true,
        "items": [
          {
            "text": "Обзор KaevCMS",
            "link": "/guide/overview"
          },
          {
            "text": "Быстрый старт",
            "link": "/guide/getting-started"
          }
        ]
      },
      {
        "text": "Установка",
        "link": "/guide/installation",
        "collapsed": true,
        "items": [
          {
            "text": "Ubuntu / VDS",
            "link": "/guide/vds"
          },
          {
            "text": "Виртуальный хостинг",
            "link": "/guide/shared-hosting"
          }
        ]
      },
      {
        "text": "Работа с CMS",
        "link": "/guide/administration",
        "collapsed": true,
        "items": [
          {
            "text": "Администрирование",
            "link": "/guide/administration"
          },
          {
            "text": "Социальная авторизация",
            "link": "/guide/social-auth",
            "collapsed": true,
            "items": [
              { "text": "Google", "link": "/guide/social-auth-google" },
              { "text": "Яндекс ID", "link": "/guide/social-auth-yandex" },
              { "text": "VK ID", "link": "/guide/social-auth-vk" },
              { "text": "Telegram", "link": "/guide/social-auth-telegram" },
              { "text": "Discord", "link": "/guide/social-auth-discord" },
              { "text": "Facebook", "link": "/guide/social-auth-facebook" }
            ]
          },
          {
            "text": "Языки",
            "link": "/guide/languages",
            "collapsed": true,
            "items": [
              {
                "text": "Добавить языковой пакет",
                "link": "/guide/language-pack"
              }
            ]
          },
          {
            "text": "Игровые серверы",
            "link": "/guide/game-servers",
            "collapsed": true,
            "items": [
              {
                "text": "Конструктор драйверов (бета)",
                "link": "/guide/driver-builder",
                "collapsed": true,
                "items": [
                  {
                    "text": "Импорт и экспорт JSON",
                    "link": "/guide/driver-json"
                  }
                ]
              }
            ]
          },
          {
            "text": "Почта",
            "link": "/guide/mail",
            "collapsed": true,
            "items": [
              {
                "text": "Режимы отправки",
                "link": "/guide/mail-modes"
              }
            ]
          },
          {
            "text": "API онлайна",
            "link": "/guide/server-online"
          },
          {
            "text": "Веб-инвентарь",
            "link": "/guide/web-inventory"
          },
          {
            "text": "Передача предметов",
            "link": "/guide/reward-delivery"
          }
        ]
      },
      {
        "text": "Модули",
        "link": "/guide/modules",
        "collapsed": false,
        "items": [
          {
            "text": "Пожертвования",
            "link": "/guide/donations",
            "collapsed": true,
            "items": [
              {
                "text": "Провайдеры",
                "link": "/guide/donations-providers",
                "collapsed": true,
                "items": [
                  {
                    "text": "ЮMoney",
                    "link": "/guide/donations-yoomoney"
                  },
                  {
                    "text": "FreeKassa",
                    "link": "/guide/donations-freekassa"
                  },
                  {
                    "text": "PayPal",
                    "link": "/guide/donations-paypal"
                  },
                  {
                    "text": "ENOT.io",
                    "link": "/guide/donations-enot"
                  },
                  {
                    "text": "LAVA Business",
                    "link": "/guide/donations-lava"
                  },
                  {
                    "text": "PrimePayments",
                    "link": "/guide/donations-primepayments"
                  },
                  {
                    "text": "Pally",
                    "link": "/guide/donations-pally"
                  },
                  {
                    "text": "Antilopay",
                    "link": "/guide/donations-antilopay"
                  },
                  {
                    "text": "BetaTransfer",
                    "link": "/guide/donations-betatransfer"
                  }
                ]
              },
              {
                "text": "Бонусы за пополнение",
                "link": "/guide/donations-bonuses"
              },
              {
                "text": "Перевод монет в игру",
                "link": "/guide/donations-exchange"
              }
            ]
          },
          {
            "text": "Магазин",
            "link": "/guide/shop",
            "collapsed": true,
            "items": [
              { "text": "Создание товаров", "link": "/guide/shop-products" }
            ]
          },
          {
            "text": "Реферальная система",
            "link": "/guide/referrals",
            "collapsed": true,
            "items": [
              { "text": "Настройка наград", "link": "/guide/referrals-rewards" }
            ]
          },
          {
            "text": "Промокоды",
            "link": "/guide/promo-codes",
            "collapsed": true,
            "items": [
              {
                "text": "Создать промокод",
                "link": "/guide/promo-codes-create"
              }
            ]
          },
          {
            "text": "Ежедневные награды",
            "link": "/guide/daily-rewards",
            "collapsed": true,
            "items": [
              {
                "text": "Создать календарь",
                "link": "/guide/daily-rewards-calendar"
              }
            ]
          },
          {
            "text": "Форум",
            "link": "/guide/forum",
            "collapsed": true,
            "items": [
              { "text": "Настройки", "link": "/guide/forum-settings" },
              { "text": "Темы оформления", "link": "/guide/forum-themes" }
            ]
          },
          {
            "text": "Комментарии к новостям",
            "link": "/guide/news-comments",
            "collapsed": true,
            "items": [
              { "text": "Настройки", "link": "/guide/news-comments-settings" },
              { "text": "Модерация", "link": "/guide/news-comments-moderation" }
            ]
          },
          {
            "text": "Голосование",
            "link": "/guide/voting",
            "collapsed": true,
            "items": [
              {
                "text": "Провайдеры",
                "link": "/guide/voting-providers",
                "collapsed": true,
                "items": [ { "text": "KTreon", "link": "/guide/voting-ktreon" } ]
              },
              { "text": "Награды", "link": "/guide/voting-rewards" },
              { "text": "История и синхронизация", "link": "/guide/voting-history" }
            ]
          },
          {
            "text": "Техподдержка",
            "link": "/guide/support-tickets",
            "collapsed": true,
            "items": [
              {
                "text": "Настройки",
                "link": "/guide/support-tickets-settings"
              },
              {
                "text": "Работа с обращениями",
                "link": "/guide/support-tickets-requests"
              }
            ]
          }
        ]
      },
      {
        "text": "Обновления",
        "link": "/guide/updates"
      },
      {
        "text": "Помощь",
        "link": "/guide/troubleshooting",
        "collapsed": true,
        "items": [
          {
            "text": "Решение проблем",
            "link": "/guide/troubleshooting"
          },
          {
            "text": "Частые вопросы",
            "link": "/guide/faq"
          },
          {
            "text": "Источники и поддержка",
            "link": "/guide/support"
          }
        ]
      },
      {
        "text": "Ресурсы",
        "link": "/resources/"
      }
    ]
  }
]
const enSidebar = [
  {
    "text": "Documentation",
    "link": "/en/guide/",
    "collapsed": false,
    "items": [
      {
        "text": "Start here",
        "link": "/en/guide/",
        "collapsed": true,
        "items": [
          {
            "text": "About KaevCMS",
            "link": "/en/guide/overview"
          },
          {
            "text": "Quick start",
            "link": "/en/guide/getting-started"
          }
        ]
      },
      {
        "text": "Installation",
        "link": "/en/guide/installation",
        "collapsed": true,
        "items": [
          {
            "text": "Ubuntu / VPS",
            "link": "/en/guide/vds"
          },
          {
            "text": "Shared hosting",
            "link": "/en/guide/shared-hosting"
          }
        ]
      },
      {
        "text": "Using KaevCMS",
        "link": "/en/guide/administration",
        "collapsed": true,
        "items": [
          {
            "text": "Administration",
            "link": "/en/guide/administration"
          },
          {
            "text": "Social sign-in",
            "link": "/en/guide/social-auth",
            "collapsed": true,
            "items": [
              { "text": "Google", "link": "/en/guide/social-auth-google" },
              { "text": "Yandex ID", "link": "/en/guide/social-auth-yandex" },
              { "text": "VK ID", "link": "/en/guide/social-auth-vk" },
              { "text": "Telegram", "link": "/en/guide/social-auth-telegram" },
              { "text": "Discord", "link": "/en/guide/social-auth-discord" },
              { "text": "Facebook", "link": "/en/guide/social-auth-facebook" }
            ]
          },
          {
            "text": "Languages",
            "link": "/en/guide/languages",
            "collapsed": true,
            "items": [
              {
                "text": "Add a language pack",
                "link": "/en/guide/language-pack"
              }
            ]
          },
          {
            "text": "Game servers",
            "link": "/en/guide/game-servers",
            "collapsed": true,
            "items": [
              {
                "text": "Driver Builder (Beta)",
                "link": "/en/guide/driver-builder",
                "collapsed": true,
                "items": [
                  {
                    "text": "Import and export JSON",
                    "link": "/en/guide/driver-json"
                  }
                ]
              }
            ]
          },
          {
            "text": "Mail",
            "link": "/en/guide/mail",
            "collapsed": true,
            "items": [
              {
                "text": "Delivery modes",
                "link": "/en/guide/mail-modes"
              }
            ]
          },
          {
            "text": "Public online API",
            "link": "/en/guide/server-online"
          },
          {
            "text": "Web Inventory",
            "link": "/en/guide/web-inventory"
          },
          {
            "text": "Item delivery",
            "link": "/en/guide/reward-delivery"
          }
        ]
      },
      {
        "text": "Modules",
        "link": "/en/guide/modules",
        "collapsed": false,
        "items": [
          {
            "text": "Donations",
            "link": "/en/guide/donations",
            "collapsed": true,
            "items": [
              {
                "text": "Providers",
                "link": "/en/guide/donations-providers",
                "collapsed": true,
                "items": [
                  {
                    "text": "YooMoney",
                    "link": "/en/guide/donations-yoomoney"
                  },
                  {
                    "text": "FreeKassa",
                    "link": "/en/guide/donations-freekassa"
                  },
                  {
                    "text": "PayPal",
                    "link": "/en/guide/donations-paypal"
                  },
                  {
                    "text": "ENOT.io",
                    "link": "/en/guide/donations-enot"
                  },
                  {
                    "text": "LAVA Business",
                    "link": "/en/guide/donations-lava"
                  },
                  {
                    "text": "PrimePayments",
                    "link": "/en/guide/donations-primepayments"
                  },
                  {
                    "text": "Pally",
                    "link": "/en/guide/donations-pally"
                  },
                  {
                    "text": "Antilopay",
                    "link": "/en/guide/donations-antilopay"
                  },
                  {
                    "text": "BetaTransfer",
                    "link": "/en/guide/donations-betatransfer"
                  }
                ]
              },
              {
                "text": "Top-up bonuses",
                "link": "/en/guide/donations-bonuses"
              },
              {
                "text": "Coin exchange",
                "link": "/en/guide/donations-exchange"
              }
            ]
          },
          {
            "text": "Shop",
            "link": "/en/guide/shop",
            "collapsed": true,
            "items": [
              { "text": "Create products", "link": "/en/guide/shop-products" }
            ]
          },
          {
            "text": "Referrals",
            "link": "/en/guide/referrals",
            "collapsed": true,
            "items": [
              { "text": "Configure rewards", "link": "/en/guide/referrals-rewards" }
            ]
          },
          {
            "text": "Promo Codes",
            "link": "/en/guide/promo-codes",
            "collapsed": true,
            "items": [
              {
                "text": "Create a promo code",
                "link": "/en/guide/promo-codes-create"
              }
            ]
          },
          {
            "text": "Daily Rewards",
            "link": "/en/guide/daily-rewards",
            "collapsed": true,
            "items": [
              {
                "text": "Create a calendar",
                "link": "/en/guide/daily-rewards-calendar"
              }
            ]
          },
          {
            "text": "Forum",
            "link": "/en/guide/forum",
            "collapsed": true,
            "items": [
              { "text": "Settings", "link": "/en/guide/forum-settings" },
              { "text": "Forum themes", "link": "/en/guide/forum-themes" }
            ]
          },
          {
            "text": "News Comments",
            "link": "/en/guide/news-comments",
            "collapsed": true,
            "items": [
              { "text": "Settings", "link": "/en/guide/news-comments-settings" },
              { "text": "Moderation", "link": "/en/guide/news-comments-moderation" }
            ]
          },
          {
            "text": "Voting",
            "link": "/en/guide/voting",
            "collapsed": true,
            "items": [
              {
                "text": "Providers",
                "link": "/en/guide/voting-providers",
                "collapsed": true,
                "items": [ { "text": "KTreon", "link": "/en/guide/voting-ktreon" } ]
              },
              { "text": "Rewards", "link": "/en/guide/voting-rewards" },
              { "text": "History and synchronization", "link": "/en/guide/voting-history" }
            ]
          },
          {
            "text": "Support Tickets",
            "link": "/en/guide/support-tickets",
            "collapsed": true,
            "items": [
              {
                "text": "Settings",
                "link": "/en/guide/support-tickets-settings"
              },
              {
                "text": "Manage tickets",
                "link": "/en/guide/support-tickets-requests"
              }
            ]
          }
        ]
      },
      {
        "text": "Updates",
        "link": "/en/guide/updates"
      },
      {
        "text": "Help",
        "link": "/en/guide/troubleshooting",
        "collapsed": true,
        "items": [
          {
            "text": "Troubleshooting",
            "link": "/en/guide/troubleshooting"
          },
          {
            "text": "FAQ",
            "link": "/en/guide/faq"
          },
          {
            "text": "Sources and support",
            "link": "/en/guide/support"
          }
        ]
      },
      {
        "text": "Resources",
        "link": "/en/resources/"
      }
    ]
  }
]
export default defineConfig({
  title: 'KaevCMS',
  base: '/KaevCMS-docs/',
  sitemap: { hostname: siteUrl },
  lang: 'ru-RU',
  description: 'KaevCMS (Каев CMS) — бесплатная CMS для сайтов серверов Lineage 2 (L2). Инструкции, личный кабинет, админка и модули. Открытый код MIT.',
  // SEO links are written to the pre-rendered page HTML during VitePress builds.
  transformHead({ page, title, description, siteConfig }) {
    const toPublicPath = file => {
      if (file === 'index.md') return ''
      if (file.endsWith('/index.md')) return file.slice(0, -'index.md'.length)
      return file.endsWith('.md') ? file.slice(0, -3) + '.html' : file
    }
    const url = siteUrl + toPublicPath(page)
    const tags = [
      ['link', { rel: 'canonical', href: url }],
      ['meta', { property: 'og:title', content: title }],
      ['meta', { property: 'og:description', content: description }],
      ['meta', { property: 'og:url', content: url }]
    ]

    // Only advertise language alternatives when both real Markdown pages exist.
    const isEnglish = page.startsWith('en/')
    const ruPage = isEnglish ? page.slice(3) : page
    const enPage = isEnglish ? page : 'en/' + page
    if (existsSync(resolve(siteConfig.srcDir, ruPage)) &&
        existsSync(resolve(siteConfig.srcDir, enPage))) {
      const ruUrl = siteUrl + toPublicPath(ruPage)
      const enUrl = siteUrl + toPublicPath(enPage)
      tags.push(
        ['link', { rel: 'alternate', hreflang: 'ru', href: ruUrl }],
        ['link', { rel: 'alternate', hreflang: 'en', href: enUrl }]
      )
      if (ruPage === 'index.md') {
        tags.push(['link', { rel: 'alternate', hreflang: 'x-default', href: ruUrl }])
      }
    }

    if (page === 'index.md' || page === 'en/index.md') {
      const english = page.startsWith('en/')
      tags.push(['script', { type: 'application/ld+json' }, JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: 'KaevCMS',
        alternateName: ['Каев CMS', 'Kaev CMS'],
        description: english
          ? 'Free open-source CMS for Lineage II (L2) game server websites.'
          : 'Бесплатная CMS и обвязка для сайтов серверов Lineage II (L2).',
        url: siteUrl,
        codeRepository: source,
        downloadUrl: source + '/releases',
        license: source + '/blob/main/LICENSE',
        applicationCategory: 'DeveloperApplication',
        isAccessibleForFree: true,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }
      })])
    }
    return tags
  },
  lastUpdated: true,
  head: [
    ['meta', { name: 'theme-color', content: '#101827' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: 'KaevCMS' }],
    ['meta', { name: 'twitter:card', content: 'summary' }],
    ['link', { rel: 'icon', type: 'image/png', href: '/KaevCMS-docs/brand/favicon-k.png' }]
  ],
  locales: {
    root: {
      label: 'Русский',
      lang: 'ru-RU',
      themeConfig: {
        nav: [
          { text: 'Главная', link: '/' },
          { text: 'Документация', link: '/guide/' },
          { text: 'Модули', link: '/guide/modules' },
          { text: 'Обновления', link: '/guide/updates' },
          { text: 'Решение проблем', link: '/guide/troubleshooting' },
          { text: 'Ресурсы', link: '/resources/' },
          { text: 'Релизы', link: '/releases/' }
        ],
        sidebar: {'/releases/':ruReleaseSidebar,'/':ruSidebar},
        editLink: { pattern: docsRepo + '/edit/main/docs/:path', text: 'Предложить исправление' },
        docFooter: { prev: 'Назад', next: 'Далее' },
        outline: { label: 'На этой странице' },
        lastUpdated: { text: 'Изменено' },
        returnToTopLabel: 'Вернуться наверх',
        sidebarMenuLabel: 'Разделы',
        darkModeSwitchLabel: 'Оформление',
        langMenuLabel: 'Язык',
        footer: {
          message: 'Независимый открытый проект. Lineage II — собственность правообладателей.',
          copyright: 'KaevCMS · MIT License'
        }
      }
    },
    en: {
      label: 'English',
      description: 'KaevCMS is a free open-source CMS for Lineage 2 (L2) server websites, with a player account, admin panel, modules and game server integration.',
      lang: 'en-US',
      link: '/en/',
      themeConfig: {
        nav: [
          { text: 'Home', link: '/en/' },
          { text: 'Documentation', link: '/en/guide/' },
          { text: 'Modules', link: '/en/guide/modules' },
          { text: 'Updates', link: '/en/guide/updates' },
          { text: 'Troubleshooting', link: '/en/guide/troubleshooting' },
          { text: 'Resources', link: '/en/resources/' },
          { text: 'Releases', link: '/en/releases/' }
        ],
        sidebar: {'/en/releases/':enReleaseSidebar,'/en/':enSidebar},
        editLink: { pattern: docsRepo + '/edit/main/docs/:path', text: 'Suggest an edit' },
        docFooter: { prev: 'Previous', next: 'Next' },
        outline: { label: 'On this page' },
        lastUpdated: { text: 'Updated' },
        returnToTopLabel: 'Back to top',
        sidebarMenuLabel: 'Contents',
        langMenuLabel: 'Language',
        footer: {
          message: 'Independent open-source project. Lineage II belongs to its respective owners.',
          copyright: 'KaevCMS · MIT License'
        }
      }
    }
  },
  themeConfig: {
    logo: { src: '/brand/kaevcms-k.webp', alt: 'KaevCMS' },
    siteTitle: false,
    search: { provider: 'local' },
    socialLinks: [
      { icon: 'github', link: source, ariaLabel: 'KaevCMS — исходный код / Source code' },
      { icon: { svg: issueIcon }, link: issueTracker, ariaLabel: 'Сообщить об ошибке / Report an issue' },
      { icon: { svg: telegramIcon }, link: telegramGroup, ariaLabel: 'Группа KaevCMS в Telegram / Telegram community' }
    ]
  }
})

