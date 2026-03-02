# TaskFlow (Task Manager Frontend)

Клиентское приложение для управления задачами с JWT-аутентификацией, кешированием запросов, Web Workers и асинхронными отчетами через WebSocket.

## Основные возможности
- Регистрация и вход (JWT) через DummyJSON API
- CRUD задач с привязкой к пользователю
- Redux + RTK Query: кеширование GET-запросов с TTL 5 минут и инвалидирование при мутациях
- CPU-intensive отчеты через Web Workers
- Асинхронная генерация отчета через API + WebSocket (Socket.io)
- Обработка ошибок и информативный UI

## Технологии
- Next.js + React + TypeScript
- MUI для UI
- Redux Toolkit + RTK Query
- Axios для запросов
- Socket.io для WebSocket
- Jest + React Testing Library

## Запуск локально
1. Установить зависимости:
   - `npm install`
2. Запуск в dev-режиме:
   - `npm run dev`
3. Открыть `http://localhost:3000`

### Демо-логин DummyJSON
- Username: `kminchelle`
- Password: `0lelplR`

## Асинхронные отчеты (WebSocket)
Для живой доставки отчета через WebSocket поднимите mock сервер:

- `node server/mock-socket-server.js`

Приложение подключится к `http://localhost:4001`. Если сокет недоступен, отчет будет построен через fallback (Worker) с уведомлением.

## Тесты
- Запуск: `npm test`
- Coverage: `npm run test:coverage`

Порог покрытия настроен на 70% (branches/functions/lines/statements).

## Docker
Сборка образа:
- `docker build -t taskflow .`

Запуск:
- `docker run -p 3000:3000 taskflow`

С docker-compose:
- `docker-compose up --build`

## CI/CD (пример пайплайна)
Ниже пример простого пайплайна (GitHub Actions). Он:
- запускает тесты
- проверяет coverage (фейл при <70%)
- собирает Docker-образ
- деплоит в локальный registry или на тестовый сервер

```yaml
name: CI

on:
  push:
    branches: [ "main" ]
  pull_request:
    branches: [ "main" ]

jobs:
  build-test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: "18"
      - run: npm install
      - run: npm run test:coverage
      - run: docker build -t taskflow:${{ github.sha }} .
      - run: docker tag taskflow:${{ github.sha }} localhost:5000/taskflow:${{ github.sha }}
      - run: docker push localhost:5000/taskflow:${{ github.sha }}
```

Для деплоя на тестовый сервер можно заменить шаги `docker tag/push` на `scp` и `docker run` или использовать registry вашей инфраструктуры.
