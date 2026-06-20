# Аналіз лабораторної роботи №2

## Що змінилося в структурі проєкту порівняно з лабораторною №1

У лабораторній роботі №1 проєкт був реалізований як простий CRUD baseline. Бізнес-логіка знаходилася переважно в Express-контролерах: `auth.controller.js`, `students.controller.js`, `sessions.controller.js`. Там одночасно виконувалися HTTP-обробка, валідація, перевірка інваріантів, пошук даних в in-memory store та формування відповіді.

Після рефакторингу в лабораторній роботі №2 проєкт поділено на чотири окремі шари:

```text
src/
├── presentation/    # HTTP-контролери, middleware, serializers, error mapping
├── application/     # use cases та оркестрація сценаріїв
├── domain/          # entities, value objects, factories, domain errors, ports
└── infrastructure/  # persistence, repositories, mappers, bcrypt, JWT
