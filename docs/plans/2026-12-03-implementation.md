# План реализации — лендинг Forge «Madeira 2027»

Спецификация: `docs/specs/forge-madeira-landing.md`. Образец кода: `/Users/irena/софикуца` (Sofa Tur).
Всё делается локально. Push, создание GitHub-репозитория, Vercel и Supabase-проекта — только после отдельного «да».

## Шаг 1. Основа проекта
- `git init` в `~/forge-madeira`, Next.js 16 + TypeScript + Tailwind 4 по образцу `package.json` Sofa Tur (те же версии, `npm install --cache <scratchpad>/npm-cache`, без глобальных установок).
- Перенос из Sofa Tur и адаптация: `src/i18n/*` (ru/ro, `/` → `/ru`, negotiate), `src/proxy.ts`, `next.config.ts` (cacheComponents, noindex-заголовок до `ALLOW_INDEXING=true`), `robots.ts` (Disallow до запуска), `lib/env.ts`, `lib/supabase/admin.ts`, `LanguageSwitcher`, vitest.
- Бренд: Tektur + Anonymous Pro (`next/font/google`), Flame `#ff7b09`, Coal `#181615`, токены в `globals.css`.

## Шаг 2. Конфиг и цены
- `src/config/expedition.ts` — даты, отель, цены (DBL 1800/2100, SGL `null`), дедлайн `2027-04-01T00:00:00+03:00`, предоплата/остаток `null`, номер WhatsApp `37369179183`, `salesOpen`.
- `src/lib/price.ts` — `getPriceTier(now)` и `getPrice(room, now)`; пустые значения → «по запросу», в dev — метка «ПЛЕЙСХОЛДЕР».
- Автопереключение: страница рендерится с `cacheLife` ≤ 1 ч (сверю по `node_modules/next/dist/docs/`), сервер сам считает тариф при заявке.
- Тесты vitest: до/после дедлайна (граница 31.03 23:59 / 01.04 00:00 Кишинёв), SGL пустой.

## Шаг 3. Секции и тексты
- `messages/ru.json`, `messages/ro.json` — все тексты; программа по дням, «включено», «отдельно», перелёт, погода — из спецификации; недостающее — видимые плейсхолдеры, ничего не выдумываю. RO — мой перевод, на вычитку.
- Компоненты: `Hero`, `Manifest`, `Route` (стилизованная SVG-схема с точками), `Days` (навигация по дням), `Author` (Анжела Георгица, владелица Mezellini; портрет-заглушка), `Stay` (Pestana Carlton 5*, 4 ночи), `Price` (две цены, зачёркивание, плашка), `Prep`, `About` (прошлые экспедиции — тексты и фото из `~/business/forge/norway`), `ApplyForm`, `Footer`. Визуал — по мотивам Norway, mobile-first.
- Фото: Unsplash (коммерческая лицензия), заранее обработанные в Dotted и сжатые в AVIF/WebP, источники в `docs/photo-credits.md`; лого Forge из `norway/img`.

## Шаг 4. Заявки
- Миграция `supabase/migrations/…_leads.sql`: таблица `leads` по спецификации, индексы, RLS включён без политик (доступ только service role).
- Server Action / `POST /api/leads`: общая zod-схема, телефон → E.164 (`libphonenumber-js`), ловушка, лимит 3 заявки/10 мин на ip_hash, дедуп по телефону 10 мин, тариф считает сервер.
- `lib/telegram.ts` — `sendMessage` через `after()`, статус в `telegram_status`.
- Экран успеха + кнопка WhatsApp с готовым текстом; при ошибке — WhatsApp как запасной путь.
- Без ключей (`.env.local` пуст) форма в dev работает в режиме «лог в консоль», чтобы можно было проверить UI. `.env.example` с именами переменных; значения вписываете вы.

## Шаг 5. Cookie и аналитика
- Баннер (необходимые / аналитика / маркетинг), Consent Mode v2 `denied` по умолчанию; Meta Pixel и GA4 грузятся только после согласия, ID из env (пока пусто → не грузятся).
- События `click_cta`, `form_start`, `Lead`/`generate_lead`, `click_whatsapp`.
- `/ru/privacy`, `/ro/privacy` — черновик политики (реквизиты — плейсхолдер, на проверку юристу).

## Шаг 6. Проверка
- `npm run typecheck`, `lint`, `test`, `build`.
- Встроенный браузер: десктоп и мобильный (375×812), RU/RO, отправка формы (dev-режим без БД), состояния ошибок, переключение цены (через подмену даты в тесте/параметр dev), консоль без ошибок, скриншоты.

## После одобрения отдельно (не входит в этот этап без вашего «да»)
- Создать приватный репозиторий `forge-madeira` на GitHub и запушить.
- Создать Supabase-проект (EU), применить миграцию; ключи и Telegram chat id вписываете вы.
- Подключить Vercel, поддомен `madeira.forgeacademy.md`, снять noindex в день запуска.

## Что пока остаётся плейсхолдером
Цена SGL, предоплата и срок остатка, условия отмены, питание сверх завтраков, темы воркшопов и био/портрет Анжелы, текст манифеста, окно прилёта, ID пикселей, chat id, реквизиты для политики. Полный список — раздел «Подтвердить / заполнить» в спецификации.
