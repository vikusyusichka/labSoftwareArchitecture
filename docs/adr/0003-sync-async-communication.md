# ADR 0003: Синхронна та асинхронна комунікація між компонентами

## Статус

Прийнято.

## Контекст

У лабораторній роботі №3 Application Layer проєкту TutorFlow було розділено на Commands і Queries за принципом CQS. Command Handlers змінюють стан системи, а Query Handlers читають дані та повертають Read Models.

До лабораторної роботи №4 основний потік виконання залишався лінійним:

```text
Controller -> Command Handler -> Domain -> Repository
