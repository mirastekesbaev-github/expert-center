# Expert Center

Лендинг сервисного центра expert-center.kz. Свёрстан по макету в Figma (версии 1440, 820 и 390).

Стек: React 19, TypeScript 7, Vite 8. Тесты: Vitest и Testing Library (юнит), Playwright (e2e на десктопе, планшете и телефоне).

## Команды

```bash
npm install
npm run dev          # локально, http://localhost:5173
npm run check        # линтер, типы, юнит-тесты
npm run build        # продакшен-сборка в dist/
npm run build:stage  # сборка для stage (robots noindex)
npm run test:e2e     # e2e по собранному dist/ (сначала npm run build)
```

Все тексты и ссылки лежат в `src/content.ts`. Перед запуском нужно заменить заглушки:
номер WhatsApp, ссылки на Telegram и Instagram, адрес, карточку 2ГИС и отзывы.

Заявки с формы уходят POST-запросом на `VITE_REQUEST_ENDPOINT`, если он задан (см. `.env.example`).
Если он не задан, открывается WhatsApp с готовым текстом заявки.

### Карта 2ГИС

В «Контактах» живая карта 2ГИС (MapGL JS API) появляется, если при сборке задан ключ
`VITE_2GIS_KEY`. Без ключа показывается нарисованная схема.

1. Получить ключ MapGL JS API в кабинете разработчика 2ГИС (platform.2gis.ru) и ограничить
   его доменами `expert-center.kz`, `stage.expert-center.kz` и `localhost`.
2. Для CI: GitHub → Settings → Secrets and variables → Actions → **Variables** →
   `TWOGIS_KEY` (ключ всё равно виден в коде страницы, поэтому это переменная, а не секрет).
   Необязательно: `TWOGIS_STYLE` — id стиля из редактора styles.2gis.com.
3. Локально: `VITE_2GIS_KEY=...` в `.env.local` (в git не попадает).
4. Координаты метки: `contacts.coordinates` в `src/shared/config/site.ts` (долгота, широта).

## Языки

Две версии с отдельными адресами: русская — `/`, казахская — `/kz/`.
Сборка кладёт `kz/index.html` со своим `<title>`, описанием, canonical и
hreflang-ссылками; обе страницы есть в `sitemap.xml`.

- Тексты лежат рядом с компонентами как `{ ru: '…', kk: '…' }`
  (тип `Localized` из `@/shared/i18n`), язык страницы — `useLocale()`.
- Заголовок и описание страницы — `src/shared/i18n/meta.ts`.
- Переключатель (`features/switch-language`) меняет язык без перезагрузки,
  адрес меняется на `/kz/` или `/`, кнопка «Назад» возвращает язык.

## Ветки и деплой

| Ветка     | Сайт                    | Окружение GitHub |
|-----------|-------------------------|------------------|
| `develop` | stage.expert-center.kz  | `stage`          |
| `master`  | expert-center.kz        | `production`     |

Workflow `.github/workflows/ci.yml` на каждый push и pull request запускает по порядку линтер, проверку типов, юнит-тесты, сборку и e2e.
После push в `develop` или `master` готовый `dist/` заливается по FTPS на хостинг Plesk (srv-plesk51.ps.kz), затем workflow проверяет, что сайт открывается.

На этой же подписке Plesk работает сайт dsn-service.kz. Деплой загружает файлы только в папку своего домена. Он не запустится, если папка похожа на корень подписки (в ней лежат `httpdocs` и `logs`) или если её путь содержит `httpdocs` или `dsn-service`. На сервере удаляются только устаревшие файлы внутри `assets/`.

### Настройка GitHub (Settings → Environments)

Переменная репозитория (Settings → Secrets and variables → Actions → Variables):

- `FTPS_HOST` = `srv-plesk51.ps.kz`

Для каждого окружения (`stage` и `production`):

- секреты `FTPS_USER` и `FTPS_PASSWORD`: FTP-аккаунт из Plesk;
- переменная `FTPS_REMOTE_DIR`: папка сайта, как её видит этот FTP-аккаунт.

Надёжнее всего завести в Plesk отдельный FTP-аккаунт для каждого домена (Сайты и домены → FTP-доступ), с домашней папкой в корне этого сайта.
Тогда `FTPS_REMOTE_DIR` = `/`. Если используется основной аккаунт подписки, укажите папку домена, например `/expert-center.kz` или `/stage.expert-center.kz`. Точный путь виден в Plesk в настройках хостинга домена, поле «Корневая директория документа».

Для `production` можно включить «Required reviewers», чтобы деплой на боевой сайт ждал подтверждения.

### Вход на stage

stage.expert-center.kz закрыт страницей входа (логин и пароль), чтобы заказчик смотрел изменения до публикации. Боевой expert-center.kz открыт всем, страницы входа на нём нет.

- Страница — `deploy/stage/login.php` (PHP, он есть на хостинге без настройки).
- При деплое на stage скрипт `scripts/stage-gate.ts` кладёт рядом с сайтом `login.php`, файл настроек `stage-auth.config.php` и правила в `.htaccess`. Без cookie входа любая страница ведёт на вход, после входа — обратно на неё.
- Сам пароль нигде не хранится: в настройках лежит только его хэш (PBKDF2-SHA256), файл настроек закрыт для посетителей. Вход держится 30 дней и переживает деплои. Смена пароля выходит из всех сессий. После 10 неверных попыток адрес блокируется на 15 минут.
- В CI вход проверяется в настоящем Apache с PHP 7.4 и 8.3 (`deploy/stage/test-gate.sh`), а после каждого деплоя — на самом stage. Без пройденной проверки stage не деплоится.

В окружение `stage` (Settings → Environments → stage) добавьте секреты:

- `STAGE_LOGIN` — логин заказчика (3–64 латинские буквы, цифры, `. _ @ -`);
- `STAGE_PASSWORD` — пароль, не короче 10 символов.

Без них деплой на stage остановится. Для домена stage.expert-center.kz в Plesk должна быть включена поддержка PHP (Сайты и домены → stage.expert-center.kz → Настройки хостинга). Если PHP выключен, проверка после деплоя это заметит.


### «Сайт в разработке» на боевом домене

До запуска expert-center.kz показывает на `/` и `/kz/` страницу «Сайт в разработке» (`soon.html`, тот же верх, что у 404 и 500: логотип и переключатель языка; кнопки «Позвонить» и WhatsApp; в поиск не попадает). Деплой на master подменяет ею `index.html` и `kz/index.html`. На stage остаётся настоящий сайт, а заглушку можно посмотреть по адресу `/soon.html`.

Чтобы открыть сайт: Settings → Environments → `production` → Variables → добавить `SITE_LAUNCHED` со значением `true`, затем перезапустить деплой master (Actions → последний запуск master → Re-run all jobs) или сделать push в master. Проверка после деплоя сама сверяет, что на домене именно то, что ожидается.
