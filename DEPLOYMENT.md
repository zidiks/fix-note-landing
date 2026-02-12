# FixNote Landing - Deployment Guide

## Проверка перед деплоем

### 1. Локальная сборка
```bash
npm run build
npm run start
```

Проверьте:
- ✅ `/` редиректит на `/ru`
- ✅ `/ru` отображает главную страницу
- ✅ `/en` отображает главную на английском
- ✅ Переключение языков работает
- ✅ Все страницы доступны: features, pricing, blog, about

### 2. Тестирование страниц

**Русская версия:**
- http://localhost:3000/ru
- http://localhost:3000/ru/features
- http://localhost:3000/ru/pricing
- http://localhost:3000/ru/blog
- http://localhost:3000/ru/blog/getting-started
- http://localhost:3000/ru/about

**Английская версия:**
- http://localhost:3000/en
- http://localhost:3000/en/features
- http://localhost:3000/en/pricing
- http://localhost:3000/en/blog
- http://localhost:3000/en/blog/getting-started
- http://localhost:3000/en/about

### 3. SEO проверка
```bash
# Sitemap
curl http://localhost:3000/sitemap.xml

# Robots
curl http://localhost:3000/robots.txt

# OG tags
curl -s http://localhost:3000/ru | grep "og:"
curl -s http://localhost:3000/en | grep "og:"
```

## Деплой на Vercel

1. Подключите GitHub репозиторий к Vercel
2. Vercel автоматически определит Next.js проект
3. Environment variables не требуются для базовой функциональности
4. Deploy!

```bash
# Или через Vercel CLI
npx vercel
```

## Деплой на другой хостинг

### Netlify
```bash
npm run build
# Deploy .next folder
```

### Docker
```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## После деплоя

1. Обновите `DOMAIN` в `src/lib/constants.ts` на реальный домен
2. Добавьте OG images в `public/images/`:
   - `og-image-ru.png` (1200x630)
   - `og-image-en.png` (1200x630)
3. Добавьте favicon и apple-touch-icon
4. Настройте analytics (Google Analytics / Yandex Metrika)

## Мониторинг

- Проверьте Google Search Console
- Добавьте sitemap: `https://fixnote.app/sitemap.xml`
- Проверьте индексацию страниц
- Мониторьте Core Web Vitals

## Обновление контента

### Добавление блог-постов

1. Создайте MDX файл в `content/ru/` и `content/en/`:

```mdx
---
title: "Заголовок поста"
description: "Описание"
date: "2026-02-15"
tags: ["tag1", "tag2"]
---

# Содержимое поста
```

2. Закоммитьте и запушьте
3. Vercel автоматически пересоберёт и задеплоит

### Обновление переводов

Редактируйте файлы:
- `src/messages/ru.json`
- `src/messages/en.json`

Commit → push → auto-deploy.
