# Resume Adapter Desktop (MVP)

Desktop-приложение на Electron + React + TypeScript для адаптации резюме под разные уровни должностей и отрасли.

## Что реализовано в MVP

- Загрузка резюме в форматах **PDF / DOCX / TXT**.
- Извлечение текста и отображение на экране.
- Выбор уровня адаптации: **TOP / Middle / Executive**.
- Выбор отрасли из списка + поле **Другое**.
- Генерация адаптированного резюме через `adaptResume()`.
- Результат включает:
  - Summary
  - Key Skills
  - Adapted Experience
  - Weak Points
  - Final Resume Version
- Копирование результата в буфер обмена.
- Сохранение результата в **TXT** или **DOCX**.
- Базовая обработка ошибок и статус процесса:
  - `Reading file…`
  - `Adapting resume…`
  - `Done`

## Архитектура

```text
src/
  main/
    main.ts                 # Electron main process + IPC
    preload.ts              # Безопасный bridge в renderer
    services/
      fileReaderService.ts  # Локальное чтение PDF/DOCX/TXT
      aiService.ts          # Сервис адаптации (точка входа)
      mockAIProvider.ts     # MVP mock-провайдер
    types/
      ai.ts                 # Интерфейс AI-провайдера
    utils/
      exportUtils.ts        # Сохранение TXT/DOCX

  renderer/
    App.tsx                 # Основной экран и workflow
    main.tsx                # Инициализация React
    components/
      StatusBadge.tsx       # Индикатор статуса
    styles/
      app.css               # Минималистичный UI

  shared/
    types.ts                # Общие типы для main/renderer
```

## Установка зависимостей

```bash
npm install
```

## Запуск в dev-режиме

```bash
npm run dev
```

Что запустится:
- Vite dev server для React;
- TypeScript watch для Electron main/preload;
- Electron window с подключением к локальному renderer.

## Сборка desktop-приложения

```bash
npm run build
```

После сборки:
- `dist/main` — main/preload
- `dist/renderer` — React UI

Запуск собранной версии (без упаковки инсталлятора):

```bash
npm run start
```

## Предположения (assumptions)

1. MVP использует mock-логику адаптации без реального LLM API.
2. Результат сохраняется пользователем вручную; приложение не хранит историю автоматически.
3. Для PDF в MVP используется текстовый парсинг, сложная верстка PDF может извлекаться частично.
4. Интерфейс в основном на русском, статусы процесса оставлены в формате из требований.

## Будущие улучшения

- Подключение реального провайдера (например, OpenAI API) через `AIProvider`.
- Экспорт в PDF и улучшенный DOCX с форматированием.
- Набор шаблонов резюме под роли/индустрии.
- История адаптаций и локальное шифрованное хранение.
- Сравнение исходной и адаптированной версии (diff view).
- Более умный анализ слабых мест и quality-score.

## Подключение AI-провайдера в будущем

1. Скопируйте `.env.example` в `.env`.
2. Добавьте ключи и выберите провайдера.
3. Реализуйте новый класс, который соответствует интерфейсу `AIProvider`.
4. Подключите его в `AIService` на основе env-переменных.
