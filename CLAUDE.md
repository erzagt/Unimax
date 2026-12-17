# UniMax — CLAUDE.md

Памятка для Claude и разработчиков. Читать перед любой работой в репозитории.

## О проекте

> **Сейчас (декабрь 2026) главная — лендинг онлайн-буткэмпа (Google Meet / Zoom)** (`content/bootcamp.ts`,
> `src/components/bootcamp/*`): 3 месяца (SAT → эссе → EC; уроки пн/ср/пт 19:00–20:30), 120 000 ₸, старт 1 января, набор до 29 декабря,
> 10–15 мест; ведут основатель Ерзат Маметаев (эссе, EC) и Алия Толымханова (SAT) — блок «Кто ведёт», `bootcamp.team`. В первую очередь для 10 класса. Заявки — `source = bootcamp`.
> Пазл программы на главном экране (`ProgramPieces.tsx`) анимирован: сборка, парение третьей детали, защёлкивание
> при наведении/нажатии, блик по месяцам; при `prefers-reduced-motion` — статичный.
> Онлайн-версия сайта (8 курсов, инструменты, наставники, пазл) **не удалена**: код в `src/components/sections/*`
> и `content/*`, просто не выводится на главной.

**UniMax** — образовательный стартап: подготовка учеников 9–10 классов к поступлению в зарубежные вузы.
Четыре направления: **SAT**, **IELTS**, **EC** (внеклассные активности, extracurriculars) и **эссе**.

- Язык интерфейса: **только русский**. Валюта цен: тенге (₸).
- Аудитория: школьники 14–16 лет и их родители. Мы храним телефоны несовершеннолетних → нужно согласие родителя.
- Сайт = лендинг + бесплатные инструменты (лид-магниты) + CRM заявок + личные кабинеты (ученик / учитель / админ).

## Стек

| Слой | Технология |
|---|---|
| Фреймворк | Next.js 16 (App Router, Turbopack, `cacheComponents: true`) + TypeScript (strict) |
| Стили | Tailwind CSS v4, дизайн-токены в `@theme` (`src/app/globals.css`) |
| UI | Свои базовые компоненты (`src/components/ui`), иконки `lucide-react` |
| Анимации | `motion` (бывший framer-motion), всегда с учётом `prefers-reduced-motion` |
| БД / Auth / файлы | Supabase: Postgres, Auth (magic link по email), Storage, RLS |
| ИИ | Claude API, модель `claude-haiku-5-5`, SDK `@anthropic-ai/sdk`, **только на сервере** |
| Валидация | `zod` (общие схемы для клиента и сервера) |
| Деплой | Vercel + Vercel Analytics |
| Пакетный менеджер | npm |

## Структура (целевая)

```
/
├─ CLAUDE.md
├─ README.md
├─ .env.example              # все переменные окружения, без значений
├─ content/                  # данные лендинга: курсы, пакеты, наставники, FAQ (потом → БД)
│  ├─ site.ts                # контакты, соцсети, тексты hero
│  ├─ directions.ts          # 4 направления и 8 курсов с ценами «от»
│  ├─ mentors.ts
│  └─ faq.ts
├─ public/                   # фото наставников, og-image
├─ supabase/
│  ├─ migrations/            # SQL-миграции (таблицы, RLS-политики, функции)
│  └─ seed.sql               # оригинальные вопросы SAT и т.п.
└─ src/
   ├─ app/
   │  ├─ (marketing)/        # лендинг /, политика конфиденциальности
   │  ├─ tools/              # essay-check, sat-mini, chances
   │  ├─ dashboard/          # кабинет ученика
   │  ├─ teacher/            # панель учителя
   │  ├─ admin/              # панель админа
   │  ├─ report/[token]/     # отчёт для родителя (только чтение)
   │  ├─ auth/               # вход по magic link, callback
   │  └─ api/                # route handlers (лиды, ИИ, экспорт CSV)
   ├─ components/
   │  ├─ ui/                 # Button, Card, GlassCard, Input, Textarea, Select, Badge, Section, …
   │  └─ sections/           # секции лендинга (Hero, Route, Directions, …)
   ├─ lib/
   │  ├─ supabase/           # client.ts (browser), server.ts (SSR), admin.ts (service role, server-only)
   │  ├─ ai/                 # клиент Claude, системные промпты (server-only)
   │  ├─ validation/         # zod-схемы
   │  ├─ rate-limit.ts
   │  └─ utils.ts
   └─ styles/                # globals.css с токенами
```

## Особенности Next.js 16 (важно!)

Версия новее, чем данные обучения ИИ. Перед кодом сверяться с документацией в `node_modules/next/dist/docs/` (см. `AGENTS.md`).

- Включён `cacheComponents`: сегментные конфиги вроде `dynamicParams`/`dynamic` несовместимы — не использовать.
- `params`/`searchParams`/`cookies()`/`headers()` — асинхронные (`await`). Типы `PageProps<"/route">`, `LayoutProps<"/">` генерируются (`npx next typegen`).
- `next/image`: `priority` устарел → для LCP-картинки `fetchPriority="high"` + `loading="eager"`.
- `middleware` переименован в `proxy`.

## Дизайн-система

Стиль: тёплый, почти монохромный, премиальный, много воздуха.

- **Цвета**: фон `#F5F4F0` (тёплый off-white), текст — почти чёрный, серые оттенки, белый. Цвет допускается **только** в маленьких пастельных иконках/бейджах направлений.
- **Шрифты**: заголовки — serif с кириллицей (Playfair Display / Cormorant Garamond через `next/font`), второе ключевое слово заголовка — *курсивом*. Основной текст — Inter / Manrope.
- **Кнопки**: капсулы (`rounded-full`). Primary — чёрная, secondary — белая с тонкой рамкой.
- **Карточки**: стеклянные (glassmorphism: полупрозрачный белый + `backdrop-blur` + тонкая светлая рамка), мягкие тени.
- Все токены (цвета, шрифты, отступы, радиусы, тени) — в `globals.css` / конфиге Tailwind. **Хардкод цветов и размеров в компонентах запрещён.**
- **Тёмная тема**: `<html data-theme="dark">`, те же токены с другими значениями (`[data-theme="dark"]` в `globals.css`), вариант Tailwind `dark:`. Кнопка — `ThemeToggle` (шапки сайта — на телефоне в мобильном меню, кабинета, админки), выбор в `localStorage` (`unimax:theme`), по умолчанию светлая; скрипт в `<head>` ставит тему до отрисовки. Текст на чёрных плашках `bg-ink` — `text-canvas` (не `text-white`), чтобы плашки инвертировались в тёмной теме.
- Базовые компоненты (`src/components/ui`): `Button` (капсула; с `href` — ссылка), `Card`, `GlassCard`, `Badge`, `IconTile` (пастельная иконка), `Input`, `Textarea`, `Select`, `Checkbox`, `Section`, `Container`, `Heading` (serif + курсив), `Accordion` (на `<details>`), `AvatarStack`, `Reveal` (анимация появления).
- Пастельные тона направлений: `sat`, `ielts`, `ec`, `essay` (утилиты `bg-sat`, `text-sat-ink` и т.д.).
- **Логотип** (`src/components/layout/Logo.tsx`, пути — `logo-paths.ts`): надпись «UniMax» (Montserrat, векторизована из файла основателя) + деталь пазла цветом `--color-brand` (#3D6BFF); в тёмной теме и на тёмных плашках (`inverse`) — одним цветом с текстом. Иконка вкладки — та же деталь (`src/app/icon.svg`). Посты Instagram — `marketing/instagram/` (README там).
- Шапка сайта (`Navbar.tsx`): гостям — «Войти» (`/login`) рядом с «Подать заявку», вошедшим — «Кабинет»/«Админка»; на телефоне в шапке иконка входа, полная кнопка и переключатель темы — в мобильном меню.
- Hero: «пазл поступления» — SVG (`AdmissionPuzzle.tsx`, геометрия в `src/lib/puzzle.ts`). Подписи деталей — `content/site.ts → hero.puzzle`.
- Страницы собираются **только** из базовых компонентов `src/components/ui`. Нужен новый вариант — расширяем компонент, а не пишем разметку с нуля.

## Правила разработки

1. **Работаем по этапам** (см. ниже). После каждого этапа — остановка, отчёт (что сделано, как запустить, как проверить) и ожидание «ок» от заказчика.
2. **Коммит после каждого рабочего шага.** Сообщения коммитов — по-русски или по-английски, в повелительном наклонении, кратко по сути.
3. **Никаких выдуманных данных.** Цены, отзывы, баллы, вузы наставников, количество учеников, статистика — только `[ЗАГЛУШКА]` (в `content/` — константа с пометкой). Нельзя придумывать «98% поступивших» и т.п.
4. **Вопросы SAT — только оригинальные**, в стиле SAT. Копировать материалы College Board запрещено.
5. **ИИ не пишет эссе за ученика.** Только обратная связь. Это закреплено в системном промпте и не обходится пользовательским вводом.
6. Mobile-first: каждую страницу проверяем на ширине 360px.
7. Доступность: семантические `<button>` / `<a>`, `label` у каждого поля, видимый focus, контраст текста ≥ 4.5:1, `alt` у изображений, анимации отключаются при `prefers-reduced-motion`.
8. TypeScript strict, без `any`. Перед коммитом: `npm run lint` и `npm run build` без ошибок.
9. Серверные компоненты по умолчанию; `"use client"` — только где нужна интерактивность.

## Безопасность (на всех этапах)

- `ANTHROPIC_API_KEY` и `SUPABASE_SERVICE_ROLE_KEY` — **только на сервере**. Модули с ними импортируют `server-only`. Никаких `NEXT_PUBLIC_` для секретов.
- **RLS включён на всех таблицах.** Новая таблица без политик не мержится.
- Роли: `student`, `teacher`, `admin` (в `profiles.role`). Ученик видит только своё; учитель — своих учеников и свою секцию; админ — всё.
- **Rate limit** на все API-роуты / server actions, особенно на ИИ (эссе: 3 проверки в день на телефон/IP).
- Ввод пользователя всегда валидируется `zod` на сервере (клиентская валидация — только для UX).
- Антиспам форм: honeypot-поле + rate limit.
- У вызовов Claude ограничен `max_tokens`, обрабатываются таймауты и ошибки API; пользователю — понятное сообщение, без стектрейсов.
- Ссылки-отчёты для родителей — по случайному неугадываемому токену, только чтение, с возможностью отозвать.

## Переменные окружения

См. `.env.example`. Локально — `.env.local` (в git не попадает).

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=        # server-only
ANTHROPIC_API_KEY=                # server-only
NEXT_PUBLIC_SITE_URL=
TELEGRAM_BOT_TOKEN=               # server-only, бот напоминаний
TELEGRAM_BOT_USERNAME=            # имя бота без @
TELEGRAM_WEBHOOK_SECRET=          # server-only, секрет вебхука
CRON_SECRET=                      # server-only, Vercel Cron присылает его в Authorization
```

Контакты (телефон/WhatsApp, Instagram, email) — в `content/site.ts`.

## Курсы и цены онлайн-версии (утверждено, ноябрь 2026; сейчас не на главной)

- 8 курсов, по 2 на направление: SAT Intensive / SAT Pro, IELTS Base / IELTS 7.0+, EC Roadmap / Project Lab, Storytelling / Essay Review. Данные — `content/directions.ts`.
- На сайте цены показываются как «от» (нижняя граница утверждённой вилки).
- Формат: **только онлайн**. Групповые курсы (SAT, IELTS, Storytelling) — потоки до 15–20 учеников; EC и Essay Review — индивидуально.
- Пакетов (годовых наборов курсов) нет — убраны по решению заказчика.

## Этапы

| # | Этап | Статус |
|---|---|---|
| 0 | CLAUDE.md, план, уточняющие вопросы | готово |
| 1 | Дизайн-токены, базовые компоненты, лендинг `/` | готово |
| 2 | Заявки (Supabase `leads`) + `/admin` для заявок | готово |
| 3 | Бесплатные инструменты: эссе (ИИ), мини-тест SAT, калькулятор шансов | в работе: мини-пробник SAT (RW + Math) готов |
| 4 | Личный кабинет ученика `/dashboard` | в работе: расписание, домашка, пробники, эссе, дедлайны + вкладка «Обучение» в админке |
| 5 | Панели учителя и админа, отчёт для родителя | — |
| 6 | Запуск: SEO, аналитика, политика, README, Lighthouse 90+ | — |

## Supabase

- Миграции — `supabase/migrations/*.sql`, применяются через SQL Editor (инструкция — `supabase/README.md`).
- Клиенты: `src/lib/supabase/server.ts` (сессия пользователя, RLS), `admin.ts` (service role, только сервер), `proxy.ts` (обновление сессии в `src/proxy.ts`).
- Проверка роли — только через `getAuth()` из `src/lib/auth.ts` (страницы, server actions, route handlers).
- Заявки создаются только сервером: `POST /api/leads` → `insertLead()` (`src/lib/leads.ts`). Инструменты этапа 3 используют тот же путь с `source`.
- Rate limit — `rateLimit()` из `src/lib/rate-limit.ts` (Postgres-функция `rate_limit_hit`).
- Доступ к кабинету: `profiles.access` (`free` после регистрации → `active` выдаёт админ). Блокировка: `profiles.blocked_at` + бан в Supabase Auth.
- Действия админа над пользователями — `src/app/admin/users/actions.ts`, каждое пишет в `admin_audit_log` через `audit()`. Заявка → ученик: кнопка «Создать аккаунт» в заявке (`convertLead`); выдача доступа `active` (в заявке или в карточке, `updateRoleAccess`) переводит связанные заявки в статус «Оплатил»; в шапке заявок — доля дошедших до оплаты.
- Оплаты (только админ; миграция `20261222000001_payments.sql`: `payment_plans` — тариф ученика: сумма, число платежей, дата первого; `payments` — полученные платежи): блок «Оплата» в карточке ученика `/admin/users/[id]` (`PaymentSection`) и раздел сайдбара «Оплаты» `/admin/payments` (сводка: получено, просрочено, должники). График и статус «оплачено / в срок / долг» — `schedule()`/`paymentState()` в `src/lib/payments.ts` (рассрочка — равные платежи раз в месяц, по умолчанию 3 × 40 000 ₸ с 1 января), actions — `src/app/admin/payments/actions.ts`.
- Заявки буткэмпа: контакт — телефон **или** Telegram (`leads.telegram`), страна (`leads.country`), согласие на обработку ПД (`leads.pd_consent_at`). Схема — `src/lib/validation/bootcamp.ts`.
- Мини-пробник SAT (`/tools/sat-mini`): режимы «полный» (RW + Math, балл из 1600), «только RW», «только Math». Задания — `src/lib/sat/rw-diagnostic.ts` и `math-diagnostic.ts` (**только сервер**, ответы не уходят в браузер; реестр разделов и `publicSections()` — `src/lib/sat/tests.ts`), проверка (включая вписываемые ответы Math) — `grade()` в `src/lib/sat/grade.ts`, server actions — `src/app/tools/sat-mini/actions.ts`. Попытки — таблица `sat_attempts`; разбор открывается после контакта → заявка `source = sat-mini` с баллом в комментарии. Все задания оригинальные; новые модули — отдельными файлами в `src/lib/sat/`.
- Кабинет ученика (`/dashboard/*`, рамка — `CabinetFrame`): расписание (`lessons`), домашка (`assignments` + `submissions`), эссе с разбором наставника (`essays`, без ИИ), дедлайны (`deadlines`, личный список), пробники SAT (`sat_attempts.user_id`). Миграция `20261209000001_student_cabinet.sql`. Доступ к учебным разделам — `hasCabinet()` / SQL `has_cabinet()` (`access = active`, учитель, админ); пробники и дедлайны доступны и бесплатному аккаунту. `submissions`/`essays` пишет только сервер (service role) после проверок в `src/app/dashboard/actions.ts`. Админ и наставник (роль `teacher`) ведут расписание, задания и разбор в `/admin/school` (`src/app/admin/school/actions.ts`, проверка — `getAuth("teacher")`, страницы — `AdminFrame allowTeacher`). Учителю видна только вкладка «Обучение», остальные разделы админки редиректят на неё; профили учеников он получает только как имена через service role (`src/lib/cabinet/admin-queries.ts`). SQL — `is_staff()`, миграция `20261210000001_teacher_school.sql`. Направления наставника — `profiles.teacher_tracks` (`sat`/`ec`/`essay`, миграция `20261211000001_teacher_tracks.sql`, SQL `staff_can(track)`): админ отмечает их на карточке учителя в `/admin/users/[id]` (action `setTeacherTracks`). Наставник ведёт занятия и задания только своих направлений (+ «Общее»), видит сдачи только по ним, эссе — только с направлением `essay`; в коде — `auth.tracks` из `getAuth()`. Группы (миграция `20261224000001_groups.sql`): `groups`, `group_members` (ученик — максимум в одной группе), `group_teachers` (у группы несколько наставников), `lessons.group_id`/`assignments.group_id` (null = «Без группы»). Админ ведёт их в разделе сайдбара «Группы» (`/admin/groups`, `/admin/groups/[id]` — состав галочками, переименовать, удалить только без занятий и заданий; actions — `src/app/admin/groups/actions.ts`). Видимость: админ — всё; наставник с группами — только ученики, занятия и задания своих групп; наставник без групп — ученики «Без группы» (пока групп нет — все); ученик видит расписание и домашку своей группы. В SQL — `my_group()`, `staff_sees_group()`, `staff_sees_student()` во всех политиках «персонал видит ученика»; в коде — `src/lib/cabinet/groups.ts` (`groupContext`, `visibleStudentIds(auth, group?)` вместо `activeStudentIds()` в «Обучении», `checkGroup` в actions), фильтр-капсулы `GroupFilter` (`?group=`, `none` — «Без группы»), поле «Группа» в формах занятия/задания/шаблона/ссылки (`GroupSelect`, скрыто при одном варианте). Шаблон расписания создаётся для одной группы, дубли считаются внутри группы. Если миграции нет, `loadGroups()` = null и `group_id` не читается и не пишется. Готовое расписание буткэмпа — блок «Расписание буткэмпа одной кнопкой» в `/admin/school`: 39 уроков пн/ср/пт 19:00–20:30 (январь — SAT, февраль — эссе, март — активности; темы и даты — из шагов курсов), своя ссылка Meet на каждый месяц; шаблон — `src/lib/cabinet/bootcamp-schedule.ts`, action `createScheduleFromTemplate` (дни, где у направления уже есть занятие, пропускает — дублей нет), `setTrackLink` меняет ссылку во всех будущих занятиях направления. Занятия видят все ученики с доступом `active`, выдавать их по ученикам не нужно. Посещаемость (миграция `20261220000001_attendance.sql`, таблица `attendance`: урок × ученик, `present`/`late`/`absent`/`excused`): вкладка «Посещаемость» в «Обучении» (`/admin/school/attendance` — сводка пропусков по ученикам и список уроков; `/admin/school/attendance/[lessonId]` — отметка, форма `AttendanceForm`, action `saveAttendance`, пишет service role после проверки направления урока). Отмечать можно с начала урока. Правило буткэмпа — `ABSENCE_LIMIT` = 2 пропуска без уважительной причины (`shared.ts`); ученик видит свои отметки и счётчик в `/dashboard/schedule`. Отчёты для родителей (миграция `20261221000001_parent_reports.sql`, таблица `parent_reports`: случайный токен 24 байта, этап `start`/`middle`/`end`/`other`, комментарий наставника, `revoked_at`, счётчик просмотров): вкладка «Отчёты родителям» в «Обучении» (`/admin/school/reports`, ученик — `/admin/school/reports/[studentId]`: создать, скопировать ссылку, поправить комментарий, отозвать; actions — `src/app/admin/school/reports/actions.ts`, доступны админу и любому наставнику). Публичная страница `/report/[token]` без входа (noindex, no-referrer) читает данные через service role на дату создания отчёта — `loadReportData` в `src/lib/cabinet/parent-report.ts`: посещаемость, домашка, тренировка, активность за 30 дней, курсы, пробники (балл — оценка UniMax), эссе. Время — Asia/Almaty, хелперы в `src/lib/cabinet/shared.ts`.
- Банк вопросов SAT (только админ): `/admin/bank` — пробники (`mocks`) из Reading and Writing (27 вопросов в модуле) и/или Math (22), вопросы — `mock_questions` (ответы читает только админ и сервер). **Адаптивность** (миграция `20261213000001_adaptive_mocks.sql`): у вопроса `module` = `m1` (baseline) / `easy` / `hard`; раздел — либо только `m1`, либо все три модуля полностью (`sectionShape`, `publishProblem`). После модуля 1 action `startModule2` (`src/app/dashboard/tests/actions.ts`) считает верные и отдаёт лёгкий или сложный модуль 2 (порог — `mocks.rw_threshold`/`math_threshold`, по умолчанию `DEFAULT_THRESHOLD` ≈60% — наше допущение). При сдаче маршрут пересчитывается сервером (`gradeSections` в `bank.ts`) и пишется в `details.sections[].route`; разбор прошлой попытки берёт сохранённый маршрут. Балл адаптивного раздела — `estimateAdaptiveRange` (наше приближение: лёгкий маршрут 200–600, сложный 350–800, не шкала College Board). Картинки к вопросам — публичный бакет Storage `sat-images`, грузит браузер админа напрямую (политика `is_admin()`), путь `mocks/<mock>/<uuid>.<ext>`. Разметка текста — как в мини-пробнике (`RichText`). Публикуется только пробник с полностью заполненными разделами (`publishProblem`); опубликованный можно править, но не добавлять/удалять/переставлять вопросы. Код: `src/lib/sat/bank-shared.ts` (общие константы), `bank.ts` (server-only: загрузка, `toQuestion`), `mock-access.ts` (доступ ученика, закрытый до срока разбор домашки), actions — `src/app/admin/bank/actions.ts`, редактор — `src/components/admin/BankForms.tsx`. Импорт списком — `/admin/bank/[id]/import?section=`: текст (метки модулей `=== BASELINE/EASY/HARD ===`, нумерация, варианты A–D, `Answer:`, `Explanation:`, `Skill:`, ключ ответов) или JSON разбирает `parseImport()` в `src/lib/sat/bank-import.ts` в браузере, action `importQuestions` перепроверяет каждый вопрос `questionSchema` и пишет разом; картинки — потом в редакторе вопроса. Весь пробник одной вставкой — кнопка «Вставить весь пробник» (`/admin/bank/[id]/import?section=all`): метки разделов `# READING AND WRITING` / `# MATH` (`sectionMarker`), позиции считаются по разделу и модулю. В тексте вопроса: строки `• …` — заметки Rhetorical Synthesis, `Table: …` + строки `| a | b |` (+ `Note: …`) — таблица; разбирает `passageParts()` (`src/lib/sat/passage.ts`) в `toQuestion` и в предпросмотрах. Готовые оригинальные пробники для вставки — `supabase/mocks/*.txt` (UniMax Practice Test 1–3: в каждом 81 RW + 66 Math, адаптивные). Миграция `20261212000001_question_bank.sql`.
- Пробник из банка у ученика: `/dashboard/tests/mock/[id]` (тренировка, если `mocks.practice`; проходить может только ученик с доступом — `hasCabinet()` в `mockAccess`, а бесплатный аккаунт видит список тренировок в `/dashboard/tests` с замком «Откроется после записи» и кнопкой заявки) или `?hw=<assignment>` (домашка). Тот же `SatTest` с параметром `mock` (экран старта — `MockIntro`), проверка — `submitMock` в `src/app/dashboard/tests/actions.ts`: попытка в `sat_attempts` (`test_id = 'mock'`, `mock_id`, `assignment_id`, `details.mode/title`), для домашки — сдача в `submissions` (`attempt_id`, статус `reviewed`). Домашку-тест сдают один раз; разбор открывается после `due_at`. Наставник с направлением SAT выбирает тест в форме задания, результаты — таблицей в карточке задания.
- Разбор пробников для наставника SAT (вкладка «Пробники», `/admin/school/tests`): список пробников с попытками; `/admin/school/tests/[mockId]` (`?hw=` — только одно задание) — разбор группы по первой попытке каждого ученика (тестовые прохождения наставников не считаются, если есть ученики): средний балл, «Фокус разбора» (слабые навыки < 70% и вопросы, где ошиблись ≥ 50%), навыки от слабых к сильным, вопросы с ошибками — сколько выбрали каждый вариант и кто ошибся; отчёт по ученику — `/admin/school/tests/attempt/[id]` (тот же `SatResult` с `staff`, разбор открыт всегда). Расчёт — `src/lib/sat/mock-stats.ts` (server-only), карточка вопроса — `QuestionPeek`. Попытки читаются через service role после проверки `auth.tracks.includes("sat")`.
- Журнал ошибок SAT (миграция `20261225000001_error_log.sql`, требует миграцию групп): ошибки не хранятся отдельно — `loadErrorLog()` (`src/lib/sat/error-log.ts`, server-only) собирает неверные и пропущенные ответы из `sat_attempts` (пробники из банка и мини-пробник; номер вопроса «RW M1 Q14»), `course_progress.last_answers` (курс SAT) и `practice_answers`; ученику ошибки домашки-теста не показываются до срока. Человек дописывает: `error_notes` (тип ошибки, «своими словами», правило; ключ `a:<попытка>:<вопрос>` / `c:<шаг>:<вопрос>` / `p:<день>:<задача>`), `sat_goals` (целевой балл), `attempt_notes` («главный вывод» после пробника — ученик или наставник). Ученик — `/dashboard/errors` (пункт сайдбара, только с доступом), наставник SAT — вкладка «Журнал ошибок» в «Обучении» (`/admin/school/errors`, ученики своих групп; `/admin/school/errors/[studentId]` — пробники с приростом и целью, «Где теряются баллы», типы ошибок, Error Log с фильтрами) и выгрузка Excel `…/export` (листы «Error Log», «Пробники», «Темы» — как в шаблоне наставника; запись .xlsx без зависимостей — `src/lib/xlsx.ts`). Общее — `error-log-shared.ts` (типы ошибок, `SKILL_EN`, zod), фильтр адреса — `error-log-filter.ts`, вид — `src/components/sat/ErrorLogView.tsx`, формы — `ErrorLogForms.tsx`, actions — `src/app/dashboard/errors/actions.ts` и `src/app/admin/school/errors/actions.ts`. Баллы — оценка UniMax (диапазон), прирост — по середине диапазона к прошлому тесту того же формата.
- Справочник поступления — `content/admissions.ts`: календарь сезона 2026–2027 (`ADMISSIONS_CALENDAR`, из таблицы основателя) и 61 вуз с полной финпомощью (`FULL_NEED_UNIVERSITIES`). Страницы `/dashboard/deadlines/calendar` и `/dashboard/deadlines/universities`, событие добавляется в «Мои дедлайны» action `addCalendarDeadline`. Каждый год обновлять.
- Курс SAT в кабинете (`/dashboard/course`, вкладка «Курсы»): 13 шагов — по одному на каждый урок SAT в январе (пн/ср/пт), темы и порядок — по силлабусу наставника SAT (нечётные уроки — RW: 1 Boundaries + формат и журнал ошибок, 3 Form, 5 Transitions/Synthesis, 7 Words in Context, 9 Structure/Cross-Text, 11 Central Ideas/Evidence, 13 графики, Inferences и стратегия времени; чётные — Math: линейные, системы, квадратные, функции и экспонента, проценты и статистика, геометрия). Поменялся силлабус — переставить содержимое файлов `sNN.ts` (номер файла = номер урока). Шаг = конспект урока, алгоритм, ловушки, 2 разобранных примера и практика из 10 оригинальных вопросов. Содержание — в коде: `src/lib/course/steps/sNN.ts` (server-only, ответы не уходят в браузер), список — `COURSE_STEPS` в `src/lib/course/index.ts`, помощники `mcq`/`spr`/`example` — `build.ts`, теория рендерится `CourseBlocks`, практика — `CoursePractice` (клиент). Шаг открывается в 20:30 (UTC+5) в день урока (`opensAt`) и только после предыдущего (`stepStates`); наставнику и админу открыто всё. Сдача — action `submitCoursePractice` (`src/app/dashboard/course/actions.ts`): проверка `isCorrect` на сервере, запись в `course_progress` через service role (первая, лучшая и последняя попытка, `last_answers` для разбора). Наставник SAT видит таблицу первых попыток в `/admin/school/course`. Миграция `20261214000001_course.sql`. Даты уроков меняются в `opensAt` шагов.
- Курс эссе (`/dashboard/course?course=essay`, февраль, 12 шагов `essay-01…12` в `src/lib/course/essay/eNN.ts`): теория своими словами (методы общие, примеры написаны для курса; материалы чужих курсов и книг не копируем), тест на понимание (helper `quiz()`) и письменное задание `task` с чеклистом самопроверки. Курсы перечислены в `COURSES` (`src/lib/course/index.ts`): у каждого своя цепочка шагов и направление наставника (`track`). Шаг пройден, когда сдан тест и (если есть) задание (`isStepDone`). Задание сдаётся прямо в шаге: компонент `CourseTaskForm`, action `submitCourseWork`, таблица `course_work` (одна работа на шаг, повторная сдача возвращает статус `submitted`, отклик остаётся). Наставник видит очередь и таблицу в `/admin/school/course?course=…`, отвечает на `/admin/school/course/work/[id]` (action `reviewCourseWork`, RLS `staff_can(track)`, запись в журнал `course_work_review`). Миграция `20261215000001_course_work.sql`.
- Курс активностей (`/dashboard/course?course=ec`, март, 14 шагов `ec-01…14` в `src/lib/course/ec/ecNN.ts`, наставник направления `ec`): как читают активности, spike, проект (идея → план → запуск → итоги → Demo Day), олимпиады, летние программы, Activities list (до 10, описание до 150 символов) и Honors (до 5, по 100 символов). Тот же движок, что у эссе: тест + задание с откликом наставника. Шаблон расписания берёт темы и даты марта из этих шагов. Лимиты Common App проверять каждый сезон.
- Файлы к домашкам (миграция `20261216000001_homework_files.sql`): PDF, Word, фото — до 10 МБ, до 3 файлов на работу (домашка `submissions.files`, задание курса `course_work.files`; задание курса можно сдать только файлом). Приватный бакет Storage `homework-files`: ученик с доступом загружает из браузера только в свою папку `<user_id>/<uuid>.<ext>` (компонент `FileAttach`), читать бакет напрямую нельзя — сервер проверяет файлы (`verifyFiles`) и выдаёт ссылки на 1 час (`signFiles`) только к работам, которые пользователь уже видит по RLS; старые файлы после пересдачи удаляются (`removeReplacedFiles`). Код: `src/lib/files.ts` (общие константы, zod), `src/lib/files-server.ts` (server-only), `src/components/files/*`.
- Маркер в Reading and Writing (`src/components/sat/Highlighter.tsx`, обёртка `Highlightable`): в мини-пробнике, пробниках из банка (`SatTest`) и практике курса SAT (`CoursePractice`) — выделил текст условия → панель с 4 цветами и ластиком, нажатие на выделенное — сменить цвет/убрать, «Стереть всё». Рисуется через CSS Custom Highlight API (`::highlight(hl-*)` и токены `--color-hl-*` в `globals.css`), разметку не меняет; выделения — смещения в тексте, хранятся в sessionStorage по ключу вопроса (в тесте — с `startedAt` попытки). Без поддержки API маркер просто не показывается.
- Вошедший ученик видит разбор мини-пробника сразу (без формы контакта), попытка сохраняется в кабинете.
- Вход: по паролю (`signInWithPassword`) или по коду из письма (`requestLoginCode` → `verifyLoginCode`), переключатель на `/login` (`?method=code` — сразу код). Регистрация: имя, класс, email, пароль, согласие → код из письма подтверждает email, после `verifyOtp` пароль сохраняется `updateUser` (если не вышло — редирект на `/account/password?retry=1`). Задать/сменить пароль — `/account/password` (action `setPassword`, пункт «Пароль для входа» в сайдбаре). Пароль: от 8 символов, буква и цифра (`passwordField`). Код: `src/app/login/actions.ts`, `src/components/auth/*`.
- Админка и кабинет — сайдбар слева (`AppSidebar`): на ≥lg сворачивается до иконок (атрибут `<html data-sidebar="collapsed">`, ключ `unimax:sidebar`, ставит тот же скрипт в `<head>`, что и тему; вариант Tailwind `sidebar-collapsed:`), на узких экранах — кнопка «Меню» и выезжающая панель. Новый раздел = строка в `tabs` (`AdminFrame.tsx` или `CabinetFrame.tsx`) + иконка в `ICONS` (`AppSidebar.tsx`).
- SAT Vocab (`/dashboard/vocab`, пункт сайдбара, только для учеников с доступом — `needsCabinet`/`hasCabinet`): 384 слова — `src/lib/vocab/words-*.ts` (определения, перевод, примеры написаны для UniMax; источник списка слов — основатель). Колода дня (`loadDeck` в `src/lib/vocab/daily.ts`, server-only): до `DAILY_NEW` = 10 новых слов в личном порядке ученика (`personalOrder` — перемешивание с зерном из user id; новые слова дня закрепляются строками в БД при первом открытии) + до `DAILY_REVIEW` = 5 слов «ещё учу» с прошлых дней. «Помню» → `status = known`, слово больше не попадается и показывается на `/dashboard/vocab/known` (поиск, А–Я/недавние, «Вернуть»). Actions `markWord`/`unlearnWord` (`src/app/dashboard/vocab/actions.ts`, service role, rate limit). Таблица `vocab_progress`, миграция `20261217000001_vocab.sql`. День — по Asia/Almaty.
- Главная кабинета ученика с доступом (`/dashboard`): «План на сегодня» (урок сегодня, открытый шаг курса, слова дня, ближайшая домашка), «Над чем поработать» (навыки SAT с точностью < 80% по последним пробникам и практике курса, ссылка на шаг курса) и серия + календарь занятий. Логика — `src/lib/cabinet/home.ts` (server-only: `loadActivity`, `todayPlan`, `weakSkills`), виджеты — `src/components/cabinet/HomeWidgets.tsx`. Активность — таблица `student_activity` (день по Asia/Almaty × вид: `course`/`vocab`/`test`/`homework`/`essay`), пишет SQL `bump_activity` через `logActivity()` (`src/lib/cabinet/activity.ts`) из server actions после успешного действия; ошибки записи активности не ломают действие. Новый вид учебного действия → вызвать `logActivity` и добавить вид в `check` таблицы. Миграция `20261218000001_activity.sql` (заполняет историю из уже сохранённых попыток).
- Тренировка дня (`/dashboard/practice`, пункт сайдбара «Тренировка», только с доступом — `needsCabinet`/`hasCabinet`): отдельный банк задач, **вопросы пробников и практики курса сюда не попадают**. Темы тренировки — официальные подтипы College Board (`src/lib/practice/topics.ts`: 11 RW + 19 Math, у каждой темы крупный навык `skill` для «Над чем поработать»). RW — задачи, написанные вручную (`src/lib/practice/rw/set-NN.ts`, сейчас 660 — по 60 на навык, ровно по 20 easy/medium/hard, буквы ответов поровну; id `rw-<навык>-NNN`, не менять после публикации; новые партии — с равной долей easy/medium/hard и равномерными буквами ответов), Math — генераторы (`src/lib/practice/math/algebra.ts`, `data.ts`, …; помощники — `helpers.ts`; задача = шаблон + зерно, id `g:<генератор>:<зерно>`, ответ, неверные варианты из типичных ошибок и разбор считает код; id генераторов не менять) + задачи-рассуждения про исследования вручную (`math/written.ts`, Inference from samples / Evaluating statistical claims). Банк — `src/lib/practice/bank.ts` (server-only: `getItem` — на сбойном зерне вернёт null, `pickItem`, `practiceTopics`, `topicsForSkill` — в тренировке только темы, где есть задачи). Режимы: `?topic=<тема>` или `?skill=<навык>` (из «Над чем поработать»: одна тема или `s:<навык>` — все его темы). Набор дня — `loadPractice` (`daily.ts`): «Микс дня» = до 3 ошибок с прошлых дней (через ≥3 дня) + до 10 по слабым навыкам (`weakSkills`) + остальное вперемешку, всего `PRACTICE_DAILY` = 15; или 15 задач одного навыка (`?skill=`). Сложность в наборе — по кругу лёгкая → средняя → сложная (`pickItem(…, want)`, `topicHasLevel`), примерно по трети; у каждой темы должны быть задачи всех трёх уровней. Набор закрепляется в `practice_sets` при первом открытии, решённые раньше задачи не повторяются. Ответ — action `answerPractice` (`src/app/dashboard/practice/actions.ts`): задача должна быть в сегодняшнем наборе, один ответ в день (`practice_answers`, unique user+item+day), проверка `isCorrect` на сервере, разбор сразу, `logActivity("practice")`. UI — `PracticeRunner` (по одной задаче, номера-кнопки, итог), карточка вопроса общая с курсом — `PracticeQuestionCard`. «Над чем поработать» учитывает тренировки за 30 дней и ведёт в тренировку навыка; в «Плане на сегодня» — пункт «Тренировка дня». Миграция `20261219000001_practice.sql` (+ вид активности `practice`). Проверка генераторов — прогнать каждый на тысячах зёрен (4 разных варианта, ответ проходит `isCorrect`, SPR ≤ 5 символов, без NaN / «1x» / «+ −») и прочитать по образцу каждого шаблона глазами. Готово: все 19 тем Math — Algebra (5), Advanced Math (3, `math/advanced.ts`; многочлены — `poly()`), Problem-Solving & Data Analysis (7), Geometry and Trigonometry (4, `math/geometry.ts`) — 95 генераторов. Чертежи — `ShapeFigure` (многоугольник + `circles`, `segments`, `dots`) и `PlaneFigure`; у чертежей подпись «Figure not drawn to scale». Навыки без своей темы (exponential, quadratics) ведут в тему через `EXTRA_SKILL_TOPICS` (`topics.ts`).
- Сайдбар (`src/components/layout/AppSidebar.tsx`) — общий для кабинета (`CabinetFrame`) и админки (`AdminFrame`); у наставника и админа в кабинете есть пункт «Админка», в админке — «Кабинет ученика».
- Ознакомительный тур (`src/components/layout/Tour.tsx`, тексты — `tours.ts`): при первом входе в кабинет или админку (флаг `unimax:tour:<cabinet|admin>:v1` в localStorage, один раз на устройство) затемнение с подсветкой пунктов сайдбара (атрибут `data-tour` = id пункта) и карточка с шагами; на узком экране тур открывает мобильное меню. Повторно — кнопка «Как устроен кабинет/админка» в сайдбаре. Новый раздел → добавить шаг в `TOURS`; поменяли тур существенно → поднять версию ключа (`v2`), чтобы его увидели все.
- Напоминания в Telegram (миграция `20261223000001_telegram.sql`: `telegram_links` — чат ученика и одноразовый код привязки; `telegram_sent` — журнал отправленного, защита от дублей). Ученик в `/dashboard/schedule` жмёт «Подключить Telegram» (`TelegramConnect`, actions `src/app/dashboard/telegram/actions.ts`) → ссылка `t.me/<бот>?start=<код>` (код 30 минут) → вебхук `/api/telegram/webhook` (секрет в заголовке `X-Telegram-Bot-Api-Secret-Token`) сохраняет `chat_id`; `/stop` — отключить. Крон `/api/cron/reminders` (`vercel.json`, 04:00 UTC = 09:00 Астаны, `Authorization: Bearer CRON_SECRET`): утром — план на день (уроки со ссылками, домашка со сроком в 48 ч), при запуске чаще (Vercel Pro или внешний планировщик каждые 15 минут) — ещё и за час до урока. Напоминание сначала «занимается» строкой в `telegram_sent`; при сбое сети отметка снимается, бот заблокирован (403) — привязка снимается. Вебхук регистрирует админ: открыть `/api/telegram/setup` после деплоя и после смены домена. Код — `src/lib/telegram.ts`. Без переменных бота карточка в кабинете не показывается.
- Шаблоны писем Auth — `supabase/templates/*.html`, вставляются вручную: Authentication → Emails → Templates.

## Деплой

- Прод: https://unimax-fawn.vercel.app
- Vercel, проект `unimax`, сборка из ветки `claude/elegant-johnson-ei5w5l` (сейчас основная ветка репозитория).
- Переменные окружения задаются в Vercel → Settings → Environment Variables (см. `.env.example`).
- После получения домена добавить `https://<домен>/auth/callback` в Supabase → Authentication → URL Configuration.

## Команды

```
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build
```
