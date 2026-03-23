# Тестовое на практику Farpost 2026 Frontend

## Примечание
- Выполнил базовое задание
- Стейт менеджер посчитал излишним для проекта
- CSS использовал модулями, для CitySelector не разделял, тк там исключительно логическое, а не стилистическое разделение на компоненты
- Реализовал жест назад на мобилке
- Написал тесты, покрытие >80%
- Собрал docker
- Реализовал выбор страны для мобилки
- Не успел реализовать выбор страны для десктопа, если кука выбрана не Россия, необходимо сделать одно из:
  - очистить куки
  - выбрать другую страну через мобильную версию
  - изменить куки через инструменты разработчика  

## Stack

- React 19
- TypeScript
- Vite
- CSS Modules
- Vitest + React Testing Library
- Docker

## Setup

```bash
npm install
```

## Development
Local access
```bash
npm run dev
```
LAN access
```bash
npm run dev -- --host
```


## Build

```bash
npm run build
```

## Tests

```bash
npm run test        # Run once
npm run test:watch  # Watch mode
npm run test:coverage  # Coverage report
```

## Docker

```bash
make build && make run
```

Or manually:

```bash
docker build -t farpost-city-selector . && docker run -d -p 8080:80 --name farpost-city-selector farpost-city-selector
```

## Makefile

```bash
make help       # Show available commands
make build      # Build Docker image
make run        # Run container
make stop       # Stop container
make clean      # Remove container and image
make rebuild    # Rebuild and run
make logs       # Show logs
```



---
made by Ivan Kolupaev