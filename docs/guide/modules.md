# Модули KaevCMS

**Выберите модуль в дереве слева.** Нажатие на название открывает его обзор, а стрелка раскрывает вложенные инструкции. Карточки ниже — дополнительный способ выбрать модуль.

Модули добавляют новые возможности для сайта и личного кабинета. Здесь представлены **шесть модулей KaevCMS**. Все они доступны бесплатно и находятся в официальном репозитории.

## Разделы модулей

- **[Пожертвования](/guide/donations)** — [Провайдеры](/guide/donations-providers) → [ЮMoney](/guide/donations-yoomoney), [перевод монет](/guide/donations-exchange).
- **[Магазин](/guide/shop)** — [создание разделов и товаров](/guide/shop-products).
- **[Реферальная система](/guide/referrals)** — [настройка наград за уровни](/guide/referrals-rewards).
- **[Промокоды](/guide/promo-codes)** — [как создать код](/guide/promo-codes-create).
- **[Ежедневные награды](/guide/daily-rewards)** — [как создать календарь](/guide/daily-rewards-calendar).
- **[Техподдержка](/guide/support-tickets)** — [настройки](/guide/support-tickets-settings) и [работа с обращениями](/guide/support-tickets-requests).

::: warning Новые модули
**Shop 1.0.6** и **Referrals 1.0.1** требуют **KaevCMS 0.57.0+**. Они доступны в исходниках `main`, но **на 3 ноября 2026 года последний опубликованный релиз — 0.56.1**. Проверяйте [релизы](https://github.com/tkachikaev/KaevCMS/releases), прежде чем устанавливать модули на рабочий сайт.
:::

## Каталог модулей

<ModuleCatalog lang="ru" />

## Как включить модуль?

1. Войдите в панель администратора под владельцем сайта.
2. Откройте раздел **«Модули»**.
3. Выберите нужный модуль, включите его и откройте настройки.
4. Для магазина и наград настройте игровой сервер, веб-инвентарь и нужные переключатели. Для реферальных наград также необходим работающий Cron. Чтобы предметы попадали персонажам, следуйте инструкции **[Передача предметов в игру](/guide/reward-delivery)**.

::: info Что значит «Бесплатно»
За перечисленные модули не требуется отдельная лицензия. Комиссии внешних платёжных сервисов (например, ЮMoney) могут взиматься отдельно. Предоставление награды из веб-инвентаря персонажу в игре зависит от настроенной игровой интеграции.
:::

## Подробная документация

- [Пожертвования — пополнение и обмен монет](https://github.com/tkachikaev/KaevCMS/blob/main/docs/ru/DONATIONS.md)
- [Промокоды — документация модуля](https://github.com/tkachikaev/KaevCMS/tree/main/modules/promo-codes)
- [Ежедневные награды — календарь подарков](https://github.com/tkachikaev/KaevCMS/blob/main/docs/ru/DAILY_REWARDS.md)
- [Техническая поддержка — обращения игроков](https://github.com/tkachikaev/KaevCMS/blob/main/modules/support-tickets/docs/README.ru.md)
- [Магазин — документация модуля](https://github.com/tkachikaev/KaevCMS/blob/main/docs/ru/SHOP.md)
- [Реферальная система — документация модуля](https://github.com/tkachikaev/KaevCMS/blob/main/docs/ru/REFERRALS.md)

[Скачать KaevCMS](https://github.com/tkachikaev/KaevCMS/releases) · [Исходный код модулей](https://github.com/tkachikaev/KaevCMS/tree/main/modules)
