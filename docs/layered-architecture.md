# Шарова архітектура TutorFlow

Після рефакторингу проєкт поділено на чотири шари.

```text
src/
├── presentation/    # HTTP, controllers, DTO, middleware, error mapping
├── application/     # use cases, orchestration
├── domain/          # entities, value objects, factories, errors, ports
└── infrastructure/  # repositories, persistence, mappers, security services
