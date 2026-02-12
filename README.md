# FixNote Landing Page

Современный лендинг для FixNote - Telegram бот + Mini App для управления знаниями.

## 🚀 Быстрый старт

```bash
# Установка зависимостей
npm install

# Запуск dev сервера
npm run dev
```

Откройте [http://localhost:3000](http://localhost:3000) - будет редирект на `/ru`

## 📦 Tech Stack

- **Next.js 15** (App Router) + TypeScript 5.7
- **Tailwind CSS 3.4** + @tailwindcss/typography
- **next-intl 4** — i18n (ru/en) через middleware
- **next-mdx-remote 5** — MDX блог
- **framer-motion 11** — анимации (как в Mini App)
- **next-themes** — dark/light mode
- **lucide-react** — иконки

## 🏗️ Структура проекта

```
fix-note-landing/
├── src/
│   ├── app/
│   │   ├── [locale]/          # Локализованные страницы
│   │   │   ├── page.tsx       # Главная
│   │   │   ├── features/      # Возможности
│   │   │   ├── pricing/       # Тарифы
│   │   │   ├── blog/          # Блог + [slug]
│   │   │   └── about/         # О проекте + FAQ
│   │   ├── sitemap.ts         # Динамический sitemap
│   │   └── robots.ts          # robots.txt
│   ├── components/
│   │   ├── layout/            # Header, Footer, LocaleSwitcher
│   │   ├── landing/           # Hero, Features, CTA
│   │   ├── pricing/           # PlanCard
│   │   ├── blog/              # MDXComponents
│   │   ├── about/             # FAQAccordion
│   │   └── ui/                # Button, GlassCard, etc.
│   ├── i18n/                  # Конфигурация i18n
│   ├── messages/              # Переводы (ru.json, en.json)
│   ├── lib/                   # Утилиты (blog, metadata, constants)
│   └── styles/                # globals.css (дизайн-система)
├── content/                   # MDX блог-посты
│   ├── ru/                    # Русские посты
│   └── en/                    # Английские посты
└── public/
    ├── fonts/pt-root-ui/      # PT Root UI шрифты
    └── images/                # Ассеты (см. TODO)
```

## 🌐 i18n (Интернационализация)

- **Default locale:** `ru` (русский)
- **Supported:** `ru`, `en`
- **URL structure:**
  - `/` → редирект на `/ru`
  - `/ru/*` — русская версия
  - `/en/*` — английская версия
- **Переключатель языка** в Header

### Как добавить/изменить переводы

Редактируйте файлы:
- `src/messages/ru.json`
- `src/messages/en.json`

## 📝 Блог (MDX)

### Добавление нового поста

1. Создайте файл в `content/ru/` и `content/en/`:

```mdx
---
title: "Заголовок поста"
description: "Краткое описание для превью"
date: "2026-02-15"
tags: ["гайд", "туториал"]
image: "/images/blog/my-post.png"  # опционально
---

# Заголовок

Контент поста в Markdown...

## Подзаголовок

- Списки
- **Жирный текст**
- [Ссылки](https://example.com)
```

2. Коммит и пуш - Vercel автоматически пересоберёт

### MDX компоненты

Доступны стандартные Markdown элементы + custom styling через `@tailwindcss/typography`

## 🎨 Дизайн-система

Основана на дизайне Mini App FixNote:

- **Шрифт:** PT Root UI (скопирован из основного проекта)
- **Цвета:**
  - Light: `#F0F0F2` (bg), `#29333F` (text), `#5865F2` (accent)
  - Dark: `#000000` (bg), `#FFFFFF` (text)
- **Стиль:** Glassmorphism, градиенты, framer-motion анимации
- **CSS vars** в `src/styles/globals.css`

## 🔧 Конфигурация

### Constants

Редактируйте `src/lib/constants.ts`:

```typescript
export const CTA_LINK = 'https://t.me/fixnote_bot';
export const DOMAIN = 'fixnote.app';
```

### Pricing

Тарифы берутся из `src/lib/constants.ts` → `PLANS`:
- Free: 0⭐
- Pro: 350⭐/мес (3500⭐/год)
- Ultra: 800⭐/мес (8000⭐/год)

Лимиты и фичи синхронизированы с основным проектом.

## 🏗️ Build & Deploy

### Локальная сборка

```bash
npm run build
npm run start
```

### Production build

```bash
npm run build
```

Результат:
- 18 статических страниц (SSG)
- Middleware для i18n routing
- Оптимизированные бандлы (~102 kB First Load JS)

### Deployment на Vercel

1. Push в GitHub
2. Подключите репозиторий к Vercel
3. Vercel автоматически определит Next.js
4. Deploy! 🚀

Или через CLI:
```bash
npx vercel
```

### Другие платформы

См. [DEPLOYMENT.md](./DEPLOYMENT.md)

## 📊 SEO

- ✅ Metadata на каждой странице (title, description, OG)
- ✅ Dynamic sitemap: `/sitemap.xml`
- ✅ Robots.txt: `/robots.txt`
- ✅ hreflang alternates для ru/en
- ⏳ JSON-LD structured data (TODO)
- ⏳ OG images (TODO - см. `public/images/README.md`)

## ✅ Тестирование

### Проверка страниц

Все страницы работают на ru/en:
- `/ru` и `/en` — главная
- `/ru/features` — возможности
- `/ru/pricing` — тарифы
- `/ru/blog` — блог
- `/ru/blog/getting-started` — пример поста
- `/ru/about` — о проекте + FAQ

### Проверка редиректов

- `/` → `/ru` (307 redirect)
- `/anything-wrong` → `/ru` (fallback)

### Проверка SEO

```bash
curl http://localhost:3000/sitemap.xml
curl http://localhost:3000/robots.txt
```

## 🐛 Известные issues

- ⚠️ Нужно добавить `metadataBase` в root layout для продакшена
- ⚠️ Плейсхолдер изображений в Hero и OG tags
- ⚠️ Нет JSON-LD structured data

См. [TODO.md](./TODO.md) для полного списка.

## 📚 Документация

- [DEPLOYMENT.md](./DEPLOYMENT.md) — гайд по деплою
- [TODO.md](./TODO.md) — чеклист доработок
- [public/images/README.md](./public/images/README.md) — требования к изображениям

## 🤝 Contributing

1. Fork репозитория
2. Create feature branch (`git checkout -b feature/amazing`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing`)
5. Open Pull Request

## 📄 License

Proprietary - FixNote 2026
