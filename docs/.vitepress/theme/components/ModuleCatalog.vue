<script setup>
import { computed } from 'vue'
import { withBase } from 'vitepress'

const props = defineProps({ lang: { type: String, default: 'ru' } })
const ru = computed(() => props.lang !== 'en')
const labels = computed(() => ru.value
  ? { free: 'Бесплатно', example: 'Для чего пригодится', comparison: 'Все модули — кратко', module: 'Модуль', description: 'Назначение', version: 'Версия', price: 'Стоимость' }
  : { free: 'Free', example: 'When to use it', comparison: 'All modules at a glance', module: 'Module', description: 'Purpose', version: 'Version', price: 'Price' }
)

const modules = [
  {
    id: 'donations', version: '1.17.14',
    ru: {
      name: 'Пожертвования',
      description: 'Игрок пополняет баланс монет через подключённую платёжную систему. Монеты также можно обменивать на игровые предметы через веб-инвентарь.',
      example: 'Подключать платёжные системы и обменивать монеты на награды.',
      short: 'Пополнение монет и обмен на предметы'
    },
    en: {
      name: 'Donations',
      description: 'Players top up their coin balance through a configured payment provider. Coins can also be exchanged for game items through Web Inventory.',
      example: 'Connect payment providers and let players exchange coins for rewards.',
      short: 'Coin top-ups and item exchange'
    }
  },
  {
    id: 'shop', version: '1.0.6',
    imageUrl: 'https://raw.githubusercontent.com/tkachikaev/KaevCMS/1e3b2148f557421fcae6eb5c1151fbae82896512/modules/shop/assets/module.webp',
    ru: {
      name: 'Магазин',
      description: 'Разделы с игровыми предметами и комплектами. Игрок покупает за монеты CMS и получает предметы в веб-инвентарь.',
      example: 'Продавать оружие, броню и готовые наборы за монеты сайта.',
      short: 'Товары и комплекты за монеты CMS'
    },
    en: {
      name: 'Shop',
      description: 'Game item and bundle catalog. Players pay with CMS wallet coins and receive their purchases in Web Inventory.',
      example: 'Sell weapons, armor and item bundles for website coins.',
      short: 'Items and bundles for wallet coins'
    }
  },
  {
    id: 'referrals', version: '1.0.1',
    imageUrl: 'https://raw.githubusercontent.com/tkachikaev/KaevCMS/1e3b2148f557421fcae6eb5c1151fbae82896512/modules/referrals/assets/module.webp',
    ru: {
      name: 'Реферальная система',
      description: 'Персональные ссылки для приглашения друзей. Подарки за уровни персонажей приглашённого игрока поступают в веб-инвентарь.',
      example: 'Поощрять игроков за друзей, достигших заданных уровней.',
      short: 'Приглашения друзей и награды за уровни'
    },
    en: {
      name: 'Referrals',
      description: 'Personal invitation links with item rewards for character-level milestones reached by invited friends.',
      example: 'Reward players when their invited friends reach level milestones.',
      short: 'Friend invites and level-based rewards'
    }
  },
  {
    id: 'promo-codes', version: '1.4.3',
    ru: {
      name: 'Промокоды',
      description: 'Создавайте промокоды с подарками для выбранного игрового сервера. Игрок активирует код и получает предметы в свой веб-инвентарь.',
      example: 'Подарок новичкам, участникам конкурса или события.',
      short: 'Подарки игрокам по промокодам'
    },
    en: {
      name: 'Promo Codes',
      description: 'Create gift codes for a selected game server. Players redeem a code to receive items in their Web Inventory.',
      example: 'Give new players or event participants a welcome gift.',
      short: 'Redeemable item rewards'
    }
  },
  {
    id: 'daily-rewards', version: '1.4.0',
    ru: {
      name: 'Ежедневные награды',
      description: 'Календарь ежедневных подарков: настройте награды на каждый день месяца. Игрок забирает доступный подарок для своего игрового аккаунта.',
      example: 'Поощрять игроков заходить каждый день.',
      short: 'Календарь ежедневных подарков'
    },
    en: {
      name: 'Daily Rewards',
      description: 'A daily gift calendar. Configure rewards for each day of the month; players claim available gifts for their game account.',
      example: 'Reward players for coming back regularly.',
      short: 'Daily gift calendars'
    }
  },
  {
    id: 'forum', version: '0.10.0',
    imageUrl: 'https://raw.githubusercontent.com/tkachikaev/KaevCMS/main/modules/forum/assets/module.webp',
    ru: {
      name: 'Форум',
      description: 'Полноценный форум с общими аккаунтами KaevCMS: готовые разделы, темы, редактор, ответы, уведомления и модерация. Отдельная регистрация не нужна.',
      example: 'Организовать сообщество игроков, помощь, объявления и предложения прямо на сайте.',
      short: 'Форум с единой авторизацией и модерацией'
    },
    en: {
      name: 'Forum',
      description: 'A full forum using existing KaevCMS accounts: ready-made sections, topics, rich-text posts, notifications and moderation. No separate sign-up.',
      example: 'Give players a place for discussions, help, announcements and suggestions.',
      short: 'Forum with shared sign-in and moderation'
    }
  },
  {
    id: 'news-comments', version: '1.0.0',
    imageUrl: 'https://raw.githubusercontent.com/tkachikaev/KaevCMS/d9968cd222e17d3ae62486a287fc435a971b035c/modules/news-comments/assets/module.webp',
    ru: {
      name: 'Комментарии к новостям',
      description: 'Обсуждения под опубликованными новостями: ответы с указанием адресата, редактирование, проверка сообщений и защита от флуда.',
      example: 'Позволить игрокам обсуждать новости сайта, сохраняя контроль над публикацией.',
      short: 'Обсуждения новостей с модерацией'
    },
    en: {
      name: 'News Comments',
      description: 'Discussions under published news: linked replies, player edits, moderation and configurable anti-spam limits.',
      example: 'Let players discuss news while keeping moderation controls.',
      short: 'Moderated news discussions'
    }
  },
  {
    id: 'voting', version: '0.6.0',
    imageUrl: 'https://raw.githubusercontent.com/tkachikaev/KaevCMS/1edc29495a7a3a41de5a634b83a2976bb4fc3702/modules/voting/assets/module.webp',
    ru: {
      name: 'Голосование',
      description: 'Интеграция с KTreon: игроки получают настроенные награды за подтверждённые голосования в веб-инвентарь.',
      example: 'Поощрять голосование за проект с отдельными наборами для игровых серверов.',
      short: 'Награды за голосование через KTreon'
    },
    en: {
      name: 'Voting',
      description: 'KTreon integration: players receive configured rewards for confirmed votes in Web Inventory.',
      example: 'Reward voting for the project with server-specific bundles.',
      short: 'Vote rewards through KTreon'
    }
  },
  {
    id: 'support-tickets', version: '1.7.3',
    ru: {
      name: 'Техническая поддержка',
      description: 'Игрок пишет администрации прямо из личного кабинета. Сотрудники отвечают, меняют статус обращения и получают уведомления.',
      example: 'Разбирать вопросы игроков без отдельного мессенджера.',
      short: 'Личные обращения игроков в поддержку'
    },
    en: {
      name: 'Support Tickets',
      description: 'Players contact administrators from the account area. Staff reply, manage ticket status and receive notifications.',
      example: 'Handle player questions without a separate messenger.',
      short: 'Private player support conversations'
    }
  }
]

const localized = item => item[ru.value ? 'ru' : 'en']
const iconSrc = item => item.imageUrl || withBase(`/modules/${item.id}.webp`)
</script>

<template>
  <section class="module-overview" :aria-label="ru ? 'Каталог модулей' : 'Module catalog'">
    <div class="module-grid">
      <article v-for="item in modules" :key="item.id" class="module-card">
        <div class="module-card__top">
          <img class="module-card__art" :src="iconSrc(item)" alt="" aria-hidden="true" width="92" height="92" loading="lazy" />
          <div class="module-card__title">
            <h2 :id="item.id">{{ localized(item).name }}</h2>
            <div class="module-card__meta">
              <span class="module-version">v{{ item.version }}</span>
              <span class="module-badge">{{ labels.free }}</span>
            </div>
          </div>
        </div>
        <p class="module-card__text">{{ localized(item).description }}</p>
        <p class="module-card__docs"><a :href="withBase((ru ? '/guide/' : '/en/guide/') + item.id)">{{ ru ? 'Открыть документацию →' : 'Open documentation →' }}</a></p>
        <div class="module-sample">
          <div class="module-sample__label">{{ labels.example }}</div>
          <p class="module-sample__value">{{ localized(item).example }}</p>
        </div>
      </article>
    </div>
    <h2>{{ labels.comparison }}</h2>
    <div class="module-table-wrap">
      <table class="module-table">
        <thead>
          <tr>
            <th>{{ labels.module }}</th>
            <th>{{ labels.description }}</th>
            <th>{{ labels.version }}</th>
            <th>{{ labels.price }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in modules" :key="item.id">
            <td class="module-table__name">
              <span class="module-table__module">
                <img class="module-table__art" :src="iconSrc(item)" alt="" aria-hidden="true" width="34" height="34" loading="lazy" />
                <span>{{ localized(item).name }}</span>
              </span>
            </td>
            <td>{{ localized(item).short }}</td>
            <td class="module-table__version">{{ item.version }}</td>
            <td><span class="module-badge">{{ labels.free }}</span></td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>

<style scoped>
.module-card__docs { margin: 0.5rem 0 0; font-weight: 600; }
.module-card__docs a { color: var(--vp-c-brand-1); }
.module-card__docs a:hover { text-decoration: underline; }
</style>
