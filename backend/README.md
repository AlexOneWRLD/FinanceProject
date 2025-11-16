# Backend - EduFinance Manager

Backend приложение на NestJS с GraphQL API.

## Технологии

- NestJS
- GraphQL (Apollo Server)
- Prisma ORM
- MySQL
- JWT Authentication

## Установка

```bash
# Установка зависимостей
npm install

# Настройка переменных окружения
cp .env.example .env
# Отредактируйте .env файл с вашими настройками

# Генерация Prisma Client
npm run prisma:generate

# Запуск миграций
npm run prisma:migrate
```

## Запуск

```bash
# Разработка
npm run start:dev

# Продакшн
npm run build
npm run start:prod
```

## Доступные команды

- `npm run start:dev` - запуск в режиме разработки с hot-reload
- `npm run build` - сборка проекта
- `npm run start:prod` - запуск продакшн версии
- `npm run prisma:generate` - генерация Prisma Client
- `npm run prisma:migrate` - создание и применение миграций
- `npm run prisma:studio` - открытие Prisma Studio для работы с БД
- `npm test` - запуск тестов
- `npm run lint` - проверка кода линтером

## GraphQL Playground

После запуска приложения GraphQL Playground доступен по адресу:
http://localhost:3000/graphql

## Структура проекта

```
src/
├── auth/           # Аутентификация
├── users/          # Пользователи
├── categories/     # Категории
├── transactions/   # Транзакции
├── projects/       # Проекты
├── budgets/        # Бюджеты
├── clients/        # Клиенты
├── payments/       # Платежи
├── contracts/      # Договоры
└── common/         # Общие утилиты
```

