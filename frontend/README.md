# Frontend - EduFinance Manager

Frontend приложение на Vue 3 с Vuetify и Apollo Client.

## Технологии

- Vue 3
- Pinia
- Apollo Client
- GraphQL
- Vuetify 3
- TypeScript
- Vite

## Установка

```bash
# Установка зависимостей
npm install

# Настройка переменных окружения
cp .env.example .env
# Отредактируйте .env файл с вашими настройками
```

## Запуск

```bash
# Разработка
npm run dev

# Сборка для продакшн
npm run build

# Превью продакшн сборки
npm run preview
```

## Доступные команды

- `npm run dev` - запуск dev сервера (http://localhost:5173)
- `npm run build` - сборка для продакшн
- `npm run preview` - превью продакшн сборки
- `npm run lint` - проверка кода линтером
- `npm run format` - форматирование кода

## Структура проекта

```
src/
├── components/     # Vue компоненты
├── views/          # Страницы приложения
├── stores/         # Pinia stores
├── composables/    # Vue composables
├── graphql/        # GraphQL запросы
│   ├── queries/
│   ├── mutations/
│   └── subscriptions/
├── router/         # Vue Router
├── utils/          # Утилиты
└── assets/         # Статические ресурсы
```

## Переменные окружения

- `VITE_API_URL` - URL GraphQL API (по умолчанию: http://localhost:3000/graphql)
- `VITE_APP_TITLE` - Название приложения

