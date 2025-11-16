# 💰 EduFinance Manager

> **Система управления финансами для образовательных и IT-проектов**  
> Разработано для ООО "Центр Цифровых и Образовательных Решений"

[![Made with NestJS](https://img.shields.io/badge/Backend-NestJS-E0234E?logo=nestjs)](https://nestjs.com/)
[![Made with Vue](https://img.shields.io/badge/Frontend-Vue.js_3-4FC08D?logo=vue.js)](https://vuejs.org/)
[![Database](https://img.shields.io/badge/Database-MySQL-4479A1?logo=mysql)](https://www.mysql.com/)
[![GraphQL](https://img.shields.io/badge/API-GraphQL-E10098?logo=graphql)](https://graphql.org/)

---

## 📋 Содержание

1. [О проекте](#-о-проекте)
2. [Возможности](#-возможности)
3. [Технологии](#-технологии)
4. [Требования](#-требования)
5. [Установка](#-установка)
6. [Запуск приложения](#-запуск-приложения)
7. [Использование](#-использование)
8. [Структура проекта](#-структура-проекта)
9. [Разработка](#-разработка)

---

## 🎯 О проекте

**EduFinance Manager** — это современное веб-приложение для управления финансами образовательных и IT-проектов. Система позволяет отслеживать доходы и расходы, управлять проектами, клиентами и студентами, а также анализировать финансовые показатели через интерактивные дашборды и графики.

### Для кого?

- Образовательные центры
- IT-компании
- Консалтинговые агентства
- Компании с проектной деятельностью

---

## ✨ Возможности

### 📊 Финансовый учет
- ✅ Учет доходов и расходов по категориям
- ✅ Привязка транзакций к проектам
- ✅ Фильтрация по типу, категории, проекту
- ✅ Поиск по описанию и сумме

### 📁 Управление проектами
- ✅ Создание и редактирование проектов
- ✅ Отслеживание бюджета проекта
- ✅ Статусы проектов (Планирование, В работе, Завершен, На паузе, Отменен)
- ✅ Цветовые индикаторы статусов

### 🏷️ Категории транзакций
- ✅ Гибкие категории с иконками
- ✅ Цветовая палитра для визуализации
- ✅ Типы: доходы и расходы
- ✅ Селектор иконок Material Design

### 👥 Управление клиентами
- ✅ База клиентов (студенты и корпоративные)
- ✅ Контактная информация
- ✅ Статистика по клиентам
- ✅ Фильтрация и поиск

### 📈 Аналитика и отчеты
- ✅ Интерактивные графики (Chart.js)
- ✅ Динамика доходов/расходов
- ✅ Распределение по категориям
- ✅ Последние транзакции на дашборде

### 🔐 Система безопасности
- ✅ JWT авторизация
- ✅ Регистрация новых пользователей
- ✅ Роли пользователей (Admin, Manager, User)
- ✅ Защита маршрутов

### 🎨 Современный интерфейс
- ✅ Material Design (Vuetify 3)
- ✅ Адаптивный дизайн
- ✅ Темная/светлая тема
- ✅ Корпоративный стиль компании

---

## 🛠 Технологии

### Backend
```
├── NestJS 10              # Фреймворк для Node.js
├── GraphQL + Apollo       # API
├── Prisma ORM            # Работа с БД
├── MySQL 8               # База данных
├── JWT                   # Авторизация
├── bcrypt                # Хеширование паролей
├── TypeScript            # Типизация
└── class-validator       # Валидация данных
```

### Frontend
```
├── Vue.js 3              # Прогрессивный фреймворк
├── Pinia                 # State management
├── Apollo Client         # GraphQL клиент
├── Vuetify 3             # UI компоненты
├── Chart.js              # Графики
├── Vue Router            # Роутинг
├── TypeScript            # Типизация
└── Vite                  # Сборщик
```

---

## 📦 Требования

Перед установкой убедитесь, что у вас установлено:

| Инструмент | Версия | Проверка | Установка |
|------------|--------|----------|-----------|
| **Node.js** | 18+ | `node --version` | [nodejs.org](https://nodejs.org/) |
| **npm** | 9+ | `npm --version` | Устанавливается с Node.js |
| **Docker Desktop** | Latest | `docker --version` | См. инструкцию ниже ⬇️ |
| **Git** | Latest | `git --version` | [git-scm.com](https://git-scm.com/) |

### 🐳 Установка Docker Desktop (если не установлен)

<details>
<summary><b>📱 macOS</b></summary>

#### Способ 1: Через официальный сайт (Рекомендуется)

1. **Скачайте Docker Desktop:**
   - Перейдите на https://www.docker.com/products/docker-desktop/
   - Нажмите "Download for Mac"
   - Выберите версию для вашего процессора:
     - **Apple Silicon (M1/M2/M3)** - для новых Mac
     - **Intel Chip** - для старых Mac

2. **Установите:**
   - Откройте скачанный файл `Docker.dmg`
   - Перетащите Docker в папку Applications
   - Откройте Docker из Applications
   - Предоставьте необходимые разрешения (потребуется пароль)

3. **Проверьте установку:**
   ```bash
   docker --version
   docker-compose --version
   ```

#### Способ 2: Через Homebrew

```bash
# Установите Homebrew (если не установлен)
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Установите Docker Desktop
brew install --cask docker

# Откройте Docker Desktop
open /Applications/Docker.app
```

#### Первый запуск:
1. Запустите Docker Desktop из Applications
2. Согласитесь с условиями использования
3. Дождитесь запуска (индикатор в верхней панели станет зеленым)
4. В терминале выполните: `docker run hello-world`

</details>

<details>
<summary><b>🪟 Windows</b></summary>

#### Требования для Windows:
- Windows 10 64-bit: Pro, Enterprise, или Education (Build 19041 или выше)
- ИЛИ Windows 11 64-bit
- WSL 2 включен

#### Шаг 1: Включите WSL 2

```powershell
# Откройте PowerShell от имени администратора и выполните:
wsl --install
```

После установки перезагрузите компьютер.

#### Шаг 2: Скачайте и установите Docker Desktop

1. **Скачайте:**
   - Перейдите на https://www.docker.com/products/docker-desktop/
   - Нажмите "Download for Windows"

2. **Установите:**
   - Запустите `Docker Desktop Installer.exe`
   - Следуйте инструкциям установщика
   - Убедитесь, что отмечена опция "Use WSL 2 instead of Hyper-V"
   - Перезагрузите компьютер после установки

3. **Запустите Docker Desktop:**
   - Найдите Docker Desktop в меню Пуск
   - Запустите приложение
   - Согласитесь с условиями
   - Дождитесь запуска

4. **Проверьте установку:**
   ```bash
   docker --version
   docker-compose --version
   ```

</details>

<details>
<summary><b>🐧 Linux (Ubuntu/Debian)</b></summary>

```bash
# Обновите пакеты
sudo apt-get update

# Установите зависимости
sudo apt-get install ca-certificates curl gnupg lsb-release

# Добавьте официальный GPG ключ Docker
sudo mkdir -p /etc/apt/keyrings
curl -fsSL https://download.docker.com/linux/ubuntu/gpg | sudo gpg --dearmor -o /etc/apt/keyrings/docker.gpg

# Добавьте репозиторий Docker
echo \
  "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.gpg] https://download.docker.com/linux/ubuntu \
  $(lsb_release -cs) stable" | sudo tee /etc/apt/sources.list.d/docker.list > /dev/null

# Установите Docker Engine
sudo apt-get update
sudo apt-get install docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin

# Добавьте пользователя в группу docker (чтобы не использовать sudo)
sudo usermod -aG docker $USER

# Перезайдите в систему или выполните:
newgrp docker

# Проверьте установку
docker --version
docker compose version
```

</details>

#### ✅ Проверка готовности Docker

После установки Docker Desktop выполните:

```bash
# Проверьте версию Docker
docker --version
# Должно вывести: Docker version 24.x.x или выше

# Проверьте Docker Compose
docker-compose --version
# Должно вывести: Docker Compose version v2.x.x или выше

# Проверьте работу Docker
docker run hello-world
# Должно вывести сообщение "Hello from Docker!"
```

> ⚠️ **Важно:** Docker Desktop должен быть **запущен** перед работой с проектом!

---

## 🚀 Установка

Следуйте этим шагам для установки и настройки проекта.

### Шаг 1: Клонирование репозитория

```bash
# Клонируйте репозиторий
git clone https://github.com/your-username/FinanceProject.git

# Перейдите в папку проекта
cd FinanceProject
```

> **Замените** `your-username` на ваше имя пользователя GitHub.

---

### Шаг 2: Установка зависимостей

#### Backend

```bash
# Перейдите в папку backend
cd backend

# Установите зависимости
npm install

# Вернитесь в корень проекта
cd ..
```

#### Frontend

```bash
# Перейдите в папку frontend
cd frontend

# Установите зависимости
npm install

# Вернитесь в корень проекта
cd ..
```

> ⏱️ **Примерное время:** 3-5 минут (зависит от скорости интернета)

---

### Шаг 3: Настройка базы данных

#### Вариант А: Используя Docker (Рекомендуется) 🐳

**3.1. Убедитесь, что Docker Desktop запущен**

- **macOS:** Откройте Docker Desktop из Applications
- **Windows:** Найдите Docker Desktop в меню Пуск
- **Linux:** Docker должен быть запущен как сервис

Дождитесь, пока Docker Desktop полностью загрузится:
- **macOS/Windows:** Индикатор в системном трее станет зеленым
- **Linux:** Проверьте статус: `sudo systemctl status docker`

**3.2. Запустите MySQL в Docker**

```bash
# Находясь в корневой папке проекта
docker-compose up -d
```

**Что происходит:**
- 🐳 Docker скачает образ MySQL 8.0 (если его нет) - ~500 MB, может занять 2-5 минут
- 🚀 Запустит контейнер с MySQL на порту 3306
- 💾 Автоматически создаст базу данных `edufinance`
- 🔐 Установит пароль root: `root`
- 📁 Создаст volume для сохранения данных

**3.3. Проверка запуска**

```bash
# Проверьте, что контейнер запущен
docker ps
```

**Ожидаемый вывод:**
```
CONTAINER ID   IMAGE       COMMAND                  STATUS         PORTS                    NAMES
abc123def456   mysql:8.0   "docker-entrypoint.s…"   Up 10 seconds  0.0.0.0:3306->3306/tcp   edufinance-mysql
```

Вы должны увидеть:
- ✅ Контейнер `edufinance-mysql`
- ✅ Статус `Up`
- ✅ Порт `0.0.0.0:3306->3306/tcp`

**3.4. Полезные команды Docker**

```bash
# Просмотр логов MySQL
docker logs edufinance-mysql

# Просмотр логов в реальном времени
docker logs -f edufinance-mysql

# Остановить контейнер
docker-compose down

# Перезапустить контейнер
docker-compose restart

# Остановить и удалить контейнер с данными
docker-compose down -v

# Подключиться к MySQL через командную строку
docker exec -it edufinance-mysql mysql -uroot -proot edufinance
```

**3.5. Проверка базы данных**

```bash
# Войдите в контейнер
docker exec -it edufinance-mysql mysql -uroot -proot

# В MySQL CLI выполните:
SHOW DATABASES;
USE edufinance;
SHOW TABLES;  # Пока будет пусто, таблицы создадутся после миграций
EXIT;
```

#### 🔧 Решение проблем с Docker

<details>
<summary><b>Ошибка: "Cannot connect to the Docker daemon"</b></summary>

**Проблема:** Docker Desktop не запущен или не работает.

**Решение:**
1. Откройте Docker Desktop
2. Дождитесь полного запуска (зеленый индикатор)
3. Попробуйте снова: `docker-compose up -d`

</details>

<details>
<summary><b>Ошибка: "port 3306 is already allocated"</b></summary>

**Проблема:** На вашем компьютере уже запущен MySQL на порту 3306.

**Решение 1:** Остановите локальный MySQL
```bash
# macOS
brew services stop mysql

# Linux
sudo systemctl stop mysql

# Windows
# Остановите MySQL через Services (services.msc)
```

**Решение 2:** Измените порт в `docker-compose.yml`
```yaml
ports:
  - "3307:3306"  # Используйте порт 3307 вместо 3306
```
И обновите `DATABASE_URL` в `backend/.env`:
```env
DATABASE_URL="mysql://root:root@127.0.0.1:3307/edufinance"
```

</details>

<details>
<summary><b>Ошибка: "Image not found" или медленная загрузка</b></summary>

**Проблема:** Проблемы с интернетом или Docker Hub.

**Решение:**
1. Проверьте интернет-соединение
2. Попробуйте снова: `docker-compose up -d`
3. Если не помогает, используйте VPN

</details>

#### 📊 Структура docker-compose.yml

Файл `docker-compose.yml` в корне проекта:

```yaml
version: '3.8'

services:
  mysql:
    image: mysql:8.0
    container_name: edufinance-mysql
    restart: always
    environment:
      MYSQL_ROOT_PASSWORD: root
      MYSQL_DATABASE: edufinance
    ports:
      - "3306:3306"
    volumes:
      - mysql_data:/var/lib/mysql
    healthcheck:
      test: ["CMD", "mysqladmin", "ping", "-h", "localhost"]
      timeout: 20s
      retries: 10

volumes:
  mysql_data:
```

#### Вариант Б: Локальный MySQL

Если у вас уже установлен MySQL:

**3.1. Создайте базу данных**

```bash
# Войдите в MySQL
mysql -u root -p

# Создайте базу данных
CREATE DATABASE edufinance;

# Выйдите
EXIT;
```

**3.2. Обновите настройки подключения**

Откройте файл `backend/.env` и измените `DATABASE_URL`:

```env
DATABASE_URL="mysql://root:your_password@localhost:3306/edufinance"
```

> **Замените** `your_password` на ваш пароль от MySQL.

---

### Шаг 4: Настройка переменных окружения

#### Backend `.env`

Файл `backend/.env` уже создан со значениями по умолчанию:

```env
# База данных
DATABASE_URL="mysql://root:root@127.0.0.1:3306/edufinance"

# JWT секрет (в продакшене используйте длинную случайную строку)
JWT_SECRET="your-secret-key-change-in-production"

# Порт сервера
PORT=3000

# CORS (для разработки)
CORS_ORIGIN="http://localhost:5173"
```

> ⚠️ **Важно:** Для продакшена обязательно смените `JWT_SECRET` на надежный ключ!

---

### Шаг 5: Миграции и наполнение базы данных

**5.1. Примените миграции**

Миграции создадут все необходимые таблицы в базе данных.

```bash
# Перейдите в папку backend (если еще не там)
cd backend

# Примените миграции к базе данных
npm run prisma:migrate
```

**Что происходит:**
- 📋 Prisma читает файл `schema.prisma`
- 🗄️ Создает 8 таблиц в базе данных:
  - `users` - пользователи системы
  - `categories` - категории транзакций
  - `transactions` - финансовые транзакции
  - `projects` - проекты компании
  - `clients` - клиенты и студенты
  - `payments` - платежи (подготовлено)
  - `contracts` - контракты (подготовлено)
  - `budgets` - бюджеты (подготовлено)
- 🔗 Создает связи между таблицами (foreign keys)
- ✅ Применяет индексы для быстрого поиска

**Ожидаемый вывод:**
```
Prisma schema loaded from prisma/schema.prisma
Datasource "db": MySQL database "edufinance" at "127.0.0.1:3306"

The following migration(s) have been applied:

migrations/
  └─ 20231115205259_init/
    └─ migration.sql

✓ Generated Prisma Client (5.7.0) to ./node_modules/@prisma/client
```

**5.2. Наполните базу тестовыми данными**

```bash
# Запустите seed скрипт
npm run prisma:seed
```

**Что создается при seed:**

<details>
<summary><b>👤 Пользователи (2 шт.)</b></summary>

| Имя | Email | Пароль | Роль |
|-----|-------|--------|------|
| Admin User | admin@edufinance.ru | admin123 | ADMIN |
| Manager User | manager@edufinance.ru | admin123 | MANAGER |

</details>

<details>
<summary><b>🏷️ Категории транзакций (10 шт.)</b></summary>

**Доходы:**
- 💰 Оплата курсов (зеленый)
- 💳 Оплата за разработку (синий)
- 📊 Консалтинговые услуги (фиолетовый)

**Расходы:**
- 👔 Зарплата сотрудников (красный)
- 🏢 Аренда офиса (оранжевый)
- 💡 Коммунальные услуги (желтый)
- 🖥️ Оборудование и техника (серый)
- 📚 Учебные материалы (коричневый)
- 📢 Маркетинг и реклама (розовый)
- 🔧 Программное обеспечение (бирюзовый)

</details>

<details>
<summary><b>📁 Проекты (4 шт.)</b></summary>

1. **Разработка платформы онлайн-обучения**
   - Бюджет: 5,000,000₽
   - Статус: В работе

2. **Курс "Python для начинающих"**
   - Бюджет: 500,000₽
   - Статус: Завершен

3. **Корпоративное обучение ООО "ТехноСофт"**
   - Бюджет: 1,500,000₽
   - Статус: В работе

4. **Мобильное приложение для образования**
   - Бюджет: 3,000,000₽
   - Статус: Планирование

</details>

<details>
<summary><b>💰 Транзакции (20 шт.)</b></summary>

- 10 доходов (оплаты за курсы, проекты)
- 10 расходов (зарплаты, аренда, оборудование)
- Общий доход: ~3,000,000₽
- Общий расход: ~1,500,000₽
- Баланс: ~1,500,000₽

</details>

<details>
<summary><b>👥 Клиенты (4 шт.)</b></summary>

**Корпоративные:**
- ООО "ТехноСофт"
- ООО "БизнесКонсалт"

**Студенты:**
- Иванов Иван Иванович
- Петрова Мария Сергеевна

</details>

**Ожидаемый вывод:**
```
🌱 Начало заполнения базы данных...

✅ Пользователи созданы
✅ Категории созданы
✅ Проекты созданы
✅ Транзакции созданы
✅ Клиенты созданы

🎉 База данных успешно заполнена тестовыми данными!
```

**5.3. Проверка данных (опционально)**

```bash
# Откройте Prisma Studio - GUI для просмотра БД
npx prisma studio
```

Откроется браузер с интерфейсом на `http://localhost:5555`, где вы сможете увидеть все созданные данные.

> 💡 **Совет:** Prisma Studio - отличный инструмент для просмотра и редактирования данных в БД!

---

## 🎮 Запуск приложения

### Запуск Backend

```bash
# Находясь в папке backend
cd backend

# Запустите сервер в режиме разработки
npm run start:dev
```

**✅ Успешный запуск:**
```
✔ Compilation successful
Application is running on: http://localhost:3000/graphql
GraphQL Playground: http://localhost:3000/graphql
```

> 💡 **Оставьте этот терминал открытым!**

---

### Запуск Frontend

**Откройте новое окно терминала:**

```bash
# Перейдите в папку frontend
cd frontend

# Запустите dev-сервер
npm run dev
```

**✅ Успешный запуск:**
```
VITE v5.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

---

### Открытие приложения

Откройте браузер и перейдите по адресу:

```
http://localhost:5173
```

---

## 👤 Использование

### Шаг 1: Вход в систему

На странице входа используйте тестовые учетные данные:

#### Администратор
```
Email: admin@edufinance.ru
Password: admin123
```

#### Менеджер
```
Email: manager@edufinance.ru
Password: admin123
```

<img width="600" alt="Страница входа" src="https://via.placeholder.com/600x400/4A90E2/FFFFFF?text=Login+Page">

> 📸 *Скриншот страницы входа (добавьте свой скриншот)*

---

### Шаг 2: Навигация по системе

После входа вы увидите главное меню с разделами:

| Раздел | Описание | Иконка |
|--------|----------|--------|
| **Дашборд** | Финансовая сводка, графики, последние транзакции | 📊 |
| **Транзакции** | Список всех доходов и расходов | 💸 |
| **Категории** | Управление категориями транзакций | 🏷️ |
| **Проекты** | Управление проектами и их бюджетами | 📁 |
| **Клиенты** | База клиентов и студентов | 👥 |

---

### Шаг 3: Основные операции

#### Создание транзакции

1. Перейдите в раздел **"Транзакции"**
2. Нажмите кнопку **"Добавить транзакцию"**
3. Заполните форму:
   - Тип (доход/расход)
   - Сумма
   - Дата
   - Категория
   - Проект (опционально)
   - Описание
4. Нажмите **"Сохранить"**

<img width="600" alt="Создание транзакции" src="https://via.placeholder.com/600x400/28A745/FFFFFF?text=Create+Transaction">

---

#### Создание проекта

1. Перейдите в раздел **"Проекты"**
2. Нажмите кнопку **"Добавить проект"**
3. Укажите:
   - Название проекта
   - Описание
   - Бюджет
   - Статус
   - Даты начала и окончания
4. Нажмите **"Сохранить"**

---

#### Управление категориями

1. Перейдите в раздел **"Категории"**
2. Нажмите **"Добавить категорию"**
3. Выберите:
   - Название
   - Тип (доход/расход)
   - Цвет (из палитры или введите HEX)
   - Иконку (из списка Material Design)
4. Нажмите **"Сохранить"**

<img width="600" alt="Выбор иконки категории" src="https://via.placeholder.com/600x400/FFC107/FFFFFF?text=Category+Icon+Picker">

---

#### Добавление клиента

1. Перейдите в раздел **"Клиенты"**
2. Нажмите **"Добавить клиента"**
3. Заполните:
   - Имя
   - Тип (Студент / Корпоративный)
   - Email
   - Телефон
4. Нажмите **"Сохранить"**

---

### Шаг 4: Аналитика и графики

На **Дашборде** доступны:

1. **Карточки с общей информацией:**
   - 💰 Общий доход
   - 💸 Общий расход
   - 💵 Баланс

2. **Графики:**
   - 📈 Динамика доходов и расходов (линейный график)
   - 🍩 Распределение расходов по категориям (круговая диаграмма)

3. **Таблица последних транзакций**

<img width="600" alt="Дашборд с графиками" src="https://via.placeholder.com/600x800/007BFF/FFFFFF?text=Dashboard+with+Charts">

---

## 📁 Структура проекта

```
FinanceProject/
│
├── backend/                    # Backend приложение (NestJS)
│   ├── prisma/
│   │   ├── migrations/        # Миграции базы данных
│   │   ├── schema.prisma      # Схема базы данных
│   │   └── seed.ts            # Наполнение БД тестовыми данными
│   │
│   ├── src/
│   │   ├── auth/              # Модуль аутентификации
│   │   ├── users/             # Модуль пользователей
│   │   ├── categories/        # Модуль категорий
│   │   ├── transactions/      # Модуль транзакций
│   │   ├── projects/          # Модуль проектов
│   │   ├── clients/           # Модуль клиентов
│   │   ├── common/            # Общие компоненты (guards, decorators, enums)
│   │   ├── app.module.ts      # Главный модуль
│   │   ├── main.ts            # Точка входа
│   │   └── schema.gql         # Сгенерированная GraphQL схема
│   │
│   ├── .env                   # Переменные окружения
│   ├── .prettierrc            # Настройки Prettier
│   ├── package.json           # Зависимости backend
│   └── tsconfig.json          # Настройки TypeScript
│
├── frontend/                   # Frontend приложение (Vue.js)
│   ├── public/                # Статические файлы
│   │   └── favicon.ico
│   │
│   ├── src/
│   │   ├── assets/            # Стили и изображения
│   │   ├── components/        # Vue компоненты
│   │   │   └── Layout.vue     # Основной layout с навигацией
│   │   ├── views/             # Страницы приложения
│   │   │   ├── Login.vue      # Страница входа/регистрации
│   │   │   ├── Dashboard.vue  # Дашборд
│   │   │   ├── Transactions.vue
│   │   │   ├── Categories.vue
│   │   │   ├── Projects.vue
│   │   │   └── Clients.vue
│   │   ├── stores/            # Pinia stores
│   │   │   └── auth.ts        # Store авторизации
│   │   ├── graphql/           # GraphQL запросы
│   │   │   └── queries/
│   │   ├── plugins/           # Плагины (Apollo, Vuetify)
│   │   ├── router/            # Vue Router
│   │   ├── types/             # TypeScript типы
│   │   └── main.ts            # Точка входа
│   │
│   ├── .prettierrc            # Настройки Prettier
│   ├── package.json           # Зависимости frontend
│   ├── vite.config.ts         # Конфигурация Vite
│   └── tsconfig.json          # Настройки TypeScript
│
├── docker-compose.yml          # Конфигурация Docker для MySQL
├── CONCEPT.md                  # Концепция проекта (детальная)
└── README.md                   # Этот файл
```

---

## 🔧 Разработка

### Полезные команды

#### Backend

```bash
# Разработка с hot-reload
npm run start:dev

# Production сборка
npm run build
npm run start:prod

# Линтер
npm run lint

# Форматирование кода
npm run format

# Prisma команды
npm run prisma:migrate      # Применить миграции
npm run prisma:seed         # Заполнить БД тестовыми данными
npm run prisma:studio       # Открыть Prisma Studio
```

#### Frontend

```bash
# Разработка с hot-reload
npm run dev

# Production сборка
npm run build

# Предпросмотр production сборки
npm run preview

# Линтер
npm run lint

# Форматирование кода
npm run format

# Проверка типов TypeScript
npm run type-check
```

---

### Работа с базой данных

#### Prisma Studio (GUI для БД)

```bash
cd backend
npm run prisma:studio
```

Откроется браузер с интерфейсом для просмотра и редактирования данных.

#### Создание новой миграции

```bash
cd backend

# После изменения schema.prisma
npx prisma migrate dev --name your_migration_name
```

---

### Стандарты кодирования

Проект использует:

- ✅ **ESLint** — для проверки качества кода
- ✅ **Prettier** — для форматирования
- ✅ **TypeScript** — для типизации

Перед коммитом запускайте:

```bash
# Backend
cd backend
npm run lint
npm run format

# Frontend
cd frontend
npm run lint
npm run format
```

---

## 🐛 Решение проблем

### Backend не запускается

**Проблема:** `Error: P1001: Can't reach database server`

**Решение:**
1. Убедитесь, что Docker Desktop запущен
2. Проверьте контейнер: `docker ps`
3. Перезапустите контейнер: `docker-compose restart`
4. Проверьте `DATABASE_URL` в `backend/.env`

---

### Frontend не подключается к backend

**Проблема:** `Load failed` или `Network error`

**Решение:**
1. Убедитесь, что backend запущен на порту 3000
2. Проверьте вывод в терминале backend
3. Откройте `http://localhost:3000/graphql` в браузере

---

### Ошибки при установке зависимостей

**Проблема:** `EACCESS` или permission errors

**Решение:**
```bash
# Очистите npm cache
npm cache clean --force

# Удалите node_modules и переустановите
rm -rf node_modules package-lock.json
npm install
```

---

### Ошибка "module is not defined"

**Решение:** Уже исправлено в `vite.config.ts`. Если проблема повторяется:

```bash
cd frontend
rm -rf node_modules/.vite dist
npm run dev
```

---

## 🎓 Дополнительные ресурсы

### Документация технологий

- [NestJS Documentation](https://docs.nestjs.com/)
- [Vue.js 3 Documentation](https://vuejs.org/)
- [Prisma Documentation](https://www.prisma.io/docs/)
- [GraphQL Documentation](https://graphql.org/learn/)
- [Vuetify 3 Documentation](https://vuetifyjs.com/)
- [Chart.js Documentation](https://www.chartjs.org/docs/)

</div>
