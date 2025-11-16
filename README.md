# Тестовое задание на позицию Trainee Frontend Developer Avito
**Подробное описание клиентской части представлено в** [README-CLIENT.MD](./client/README-CLIENT.md)

## Установка решения через Docker

### Запуск приложения

```bash
docker compose up --build
```

После запуска клиент и сервер будут доступны по следующим адресам:
- **Frontend**: http://localhost
- **Backend API**: http://localhost:3000

### Остановка

```bash
docker compose down
```

## Альтернативный запуск (локальная разработка)

### Требования
- Node.js 18+
- npm

### Backend

```bash
cd server
npm install
npm start
```

Сервер запустится на http://localhost:3000

### Frontend

```bash
cd avito-trainee-assignment-winter-2025-frontend
npm install
npm run dev
```

Приложение откроется на http://localhost:5173


