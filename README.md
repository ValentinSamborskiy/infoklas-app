# Інфо-клас

Навчальний вебзастосунок «Інфо-клас» (лабораторна робота № 1–2).

## Вимоги до середовища
- PHP 8.2+ (`pdo_mysql`, `mbstring`, `json`, `curl`)
- Composer 2.x
- Node.js LTS (v20+) і npm
- Git 2.x

## Запуск
1. Скопіюйте `.env.example` у `.env` та за потреби оновіть параметри.
2. Встановіть залежності: `composer install` та `npm install`.
3. Перевірте середовище: `php scripts/check-env.php`.
4. Запустіть сервер: `php -S localhost:8000 -t public`.

## Структура каталогів
`public/`, `src/`, `config/`, `database/`, `tests/`, `docs/`, `storage/`, `scripts/`.

## Автор
Валентин Самборський.
