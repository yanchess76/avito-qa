# Task Tracker E2E Tests

## Описание
Проект содержит автоматизированные E2E-тесты для проверки основных пользовательских сценариев task-трекера:
- создание задачи
- открытие карточки задачи
- поиск задачи
- переход на доску проекта

Тесты реализованы с использованием Playwright.


## Установка зависимостей

- npm install
- npx playwright install


## Запуск тестов

- npx playwright test
- npx playwright test --headed


## Структура

- tests/task-tracker.spec.ts — E2E-тесты Playwright
- TESTCASES.md — описание тест-кейсов
- BUGS.md — баги
