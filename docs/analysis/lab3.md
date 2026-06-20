# Аналіз лабораторної роботи №3

## Що змінилося в структурі проєкту порівняно з лабораторною №2

У лабораторній роботі №2 проєкт TutorFlow уже був поділений на чотири шари: Presentation, Application, Domain та Infrastructure. Application Layer містив use cases, які відповідали за сценарії використання системи. Проте читання і запис ще не були явно розділені.

У лабораторній роботі №3 Application Layer було рефакторено за принципом CQS — Command-Query Separation. Тепер операції запису і читання розділені на окремі пакети:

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
