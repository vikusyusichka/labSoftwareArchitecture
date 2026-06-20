# TutorFlow — Management Portal API

TutorFlow — REST API для репетиторів, яке дозволяє реєструвати користувачів, вести базу учнів і планувати навчальні заняття.

Проєкт створено як baseline у лабораторній роботі №1 і відрефакторено в лабораторній роботі №2 у шарову архітектуру з окремою доменною моделлю.

## Стек

- Node.js + Express — REST API
- JWT-автентифікація (`jsonwebtoken`)
- `bcryptjs` для хешування паролів
- In-memory infrastructure adapter для збереження даних
- Jest + Supertest для тестування

## Запуск

```bash
npm install
npm start
