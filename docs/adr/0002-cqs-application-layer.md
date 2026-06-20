# ADR 0002: CQS у Application Layer

## Статус

Прийнято.

## Контекст

У лабораторній роботі №2 проєкт TutorFlow було розділено на чотири шари:

- Presentation;
- Application;
- Domain;
- Infrastructure.

Application Layer складався з use cases. Один use case відповідав за один сценарій, але операції запису та читання ще не були явно розділені. Наприклад, створення учня і отримання списку учнів знаходилися в одному application-рівні, хоча мають різні вимоги до логіки, тестування та оптимізації.

У лабораторній роботі №3 потрібно застосувати CQS — Command-Query Separation. Це означає, що операції, які змінюють стан системи, мають бути відокремлені від операцій, які тільки читають дані.

## Рішення

У TutorFlow Application Layer розділено на:

```text
src/application/
├── commands/
│   ├── auth/
│   ├── students/
│   └── sessions/
└── queries/
    ├── auth/
    ├── students/
    └── sessions/
