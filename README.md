# Auto Scraper Service

Сервис для сбора объявлений с carsensor.net с API, админ-панелью и AI Telegram-ботом.

## Технологический стек
- **Backend**: FastAPI, SQLAlchemy, Playwright (Scraper), Aiogram.
- **AI**: OpenAI API (через OpenRouter) для Function Calling.
- **Frontend**: Next.js, Zustand, Tailwind CSS.
- **Database**: PostgreSQL.
- **Infrastructure**: Docker, Docker Compose.

## Архитектурные решения
- **Function Calling**: Используется для извлечения параметров поиска (марка, цена) из естественного языка пользователя.
- **Upsert Logic**: Парсер обновляет существующие записи по уникальной ссылке (URL), предотвращая дубликаты.
- **Security**: JWT-авторизация для защиты API и фронтенда.
- **Seeding**: Автоматическое создание администратора при первом запуске.

## Запуск проекта
1. Создайте файл `.env` на основе `.env.example` и заполните ключи.
2. Запустите проект одной командой:
   ```bash
   docker-compose up --build

Учетные данные админа
Логин: admin

Пароль: admin_password
