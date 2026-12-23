import type { Dict } from './en';

export const ru: Dict = {
  meta: {
    siteName: 'asrtech',
    homeTitle: 'asrtech — минималистичный софт для инженеров',
    homeDescription:
      'Небольшие, сфокусированные, открытые инструменты для инженеров. Начните с Lightrail — сетевой границы для ИИ-агентов.',
    notFoundTitle: 'Страница не найдена — asrtech',
  },
  a11y: {
    skipToContent: 'Перейти к содержимому',
    themeToggle: 'Переключить цветовую тему',
    languageSwitcher: 'Язык',
    logoHome: 'asrtech — на главную',
  },
  nav: {
    products: 'Продукты',
    github: 'GitHub',
  },
  hero: {
    eyebrow: 'Хаб программного обеспечения',
    title: 'Минималистичный софт, которому можно доверять.',
    subtitle:
      'asrtech создаёт небольшие, сфокусированные инструменты для инженеров. Каждый продукт с открытым исходным кодом, с документацией и одним бинарником — без сюрпризов.',
    ctaPrimary: 'Смотреть продукты',
    ctaSecondary: 'Смотреть на GitHub',
  },
  principles: {
    heading: 'Принципы',
    items: [
      {
        title: 'Открытый код прежде всего',
        text: 'Исходный код, задачи и дорожная карта открыты. Вы можете прочитать код до того, как ему доверите.',
      },
      {
        title: 'Минимализм по умолчанию',
        text: 'Один бинарник, один конфиг, без control plane. Ничего лишнего.',
      },
      {
        title: 'Fail closed',
        text: 'Если политику нельзя вычислить, запрос запрещается — никогда молча не пересылается.',
      },
    ],
  },
  products: {
    heading: 'Продукты',
    subheading: 'Инструменты с открытым кодом — у каждого одна понятная задача.',
    viewDetails: 'Подробнее',
    starsLabel: 'звёзд на GitHub',
    status: {
      'in-development': 'В разработке',
      released: 'Выпущен',
      planned: 'Планируется',
    },
  },
  footer: {
    tagline: 'Минималистичный софт для инженеров.',
    productsLabel: 'Продукты',
    rights: '© 2026 asrtech. Все права защищены.',
    builtWith: 'Создано на Astro.',
  },
  product: {
    backToProducts: 'Все продукты',
    repository: 'Репозиторий GitHub',
    dockerImage: 'Docker-образ',
    dockerPull: 'Скачать образ',
    docs: 'Документация',
    overview: 'Обзор',
    capabilities: 'Возможности',
    releases: 'Релизы',
    releasesEmpty:
      'Релизов пока нет — первый появится здесь сразу после выхода.',
    releasesViewAll: 'Все релизы на GitHub',
    preRelease: 'Предрелиз',
    quickStart: 'Быстрый старт',
    docker: 'Docker',
    statusTitle: 'Статус',
    statusNote:
      'Lightrail активно развивается. Основной путь уже работает; поддержка HTTP/2, gRPC, SQL и WebSocket — в планах.',
    notYetTitle: 'Ещё не реализовано',
    copy: 'Копировать',
    copied: 'Скопировано',
    dockerNote:
      'Образ собирается на базе distroless под непривилегированным пользователем. Теги публикуются вместе с релизами.',
    callout:
      'Он работает fail closed. Несовпавшее направление, отсутствующий секрет или полезная нагрузка, которую нельзя проверить, — запрещаются, а не пересылаются.',
  },
  lightrail: {
    name: 'Lightrail',
    tagline: 'Сетевая граница для ИИ-агентов.',
    summary:
      'Разрешайте каждое исходящее соединение, выдавайте секреты в момент запроса, валидируйте и редактируйте каждую полезную нагрузку — один статичный бинарник, без control plane.',
    description: [
      'ИИ-агент с лёгкостью отправит ваш API-ключ на домен, который он выдумал, или утечёт учётные данные в JSON-тело, которое никто не проверил. Поправить это внутри приложения нельзя — агент пишет свои собственные запросы. Единственное место, где их ещё можно контролировать, — сетевая граница.',
      'Lightrail работает sidecar-ом в том же сетевом неймспейсе и прозрачно перехватывает исходящий TCP — без Envoy, Istio и без изменений в приложении или агенте. Правила, секреты, схемы и маскировка описываются YAML-конфигурацией и проходят через GitOps или CI.',
    ],
    features: [
      {
        title: 'Фильтрация egress',
        text: 'Правила матчатся по хосту или TLS SNI — exact, wildcard или regexp. Без совпадения соединение запрещено, пустой конфиг запрещает всё.',
      },
      {
        title: 'Брокеринг секретов',
        text: 'Ссылки вида vault://… разрешаются в момент запроса и внедряются в заголовок, query-параметр или JSON-путь. Значения не попадают в конфиг, логи или промпт.',
      },
      {
        title: 'Валидация полезной нагрузки',
        text: 'Всё тело запроса проверяется по JSON Schema — включая конверты JSON-RPC и MCP.',
      },
      {
        title: 'Маскировка PII',
        text: 'Заголовки, query-параметры, JSON-пути, собственные regex и семь встроенных детекторов очищают PII в обе стороны.',
      },
      {
        title: 'Кэш ответов',
        text: 'Кэширование по правилу: in-process, Redis или на диске. Сбой кэша в рантайме даёт miss, а не блокировку.',
      },
      {
        title: 'Трассировка OpenTelemetry',
        text: 'Каждое решение трассируется через OTLP со стабильными JSON-кодами ошибок, на которые можно настроить алерты.',
      },
    ],
    quickStart:
      '# 1. Установить CLI и sidecar в GOBIN\ngo install github.com/alserok/lightrail/cmd/lightrail@latest\ngo install github.com/alserok/lightrail/cmd/lightrail-sidecar@latest\n\n# 2. Проверить, что конфигурация парсится — на любой ОС\nlightrail config validate --config examples/config.yaml\n\n# 3. Запустить sidecar с ней\nlightrail-sidecar --config examples/config.yaml',
    dockerPull: 'docker pull alserok/lightrail:latest',
  },
};
