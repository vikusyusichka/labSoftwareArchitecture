const {
    CreateStudentCommand,
    CreateStudentCommandHandler,
  } = require('../../../src/modules/core/application/commands/students');
  
  const {
    CreateSessionCommand,
    CreateSessionCommandHandler,
  } = require('../../../src/modules/core/application/commands/sessions');
  
  const { StudentFactory, SessionFactory } = require('../../../src/modules/core/domain/factories');
  const Student = require('../../../src/modules/core/domain/entities/Student');
  const Session = require('../../../src/modules/core/domain/entities/Session');
  
  const InMemoryNotificationService = require('../../../src/modules/core/notifications/InMemoryNotificationService');
  const InProcessEventBus = require('../../../src/modules/core/infrastructure/events/InProcessEventBus');
  const NotificationEventSubscriber = require('../../../src/modules/core/notifications/subscribers/NotificationEventSubscriber');
  const { StudentCreatedEvent } = require('../../../src/modules/core/application/events');
  
  describe('Notification communication', () => {
    test('synchronous notification waits for side component', async () => {
      const notificationService = new InMemoryNotificationService({ delayMs: 20 });
  
      const sessionRepository = {
        hasOverlap: jest.fn(async () => false),
        save: jest.fn(async (session) => new Session({
          id: 1,
          tutorId: session.tutorId,
          studentId: session.studentId,
          startsAt: session.timeRange.startsAt,
          endsAt: session.timeRange.endsAt,
          topic: session.topic,
        })),
      };
  
      const sessionFactory = new SessionFactory({
        studentRepository: {
          findByIdForTutor: jest.fn(async () => new Student({
            id: 1,
            tutorId: 1,
            fullName: 'Egor Petrov',
            subject: 'Math',
          })),
        },
        sessionRepository,
      });
  
      const handler = new CreateSessionCommandHandler({
        sessionFactory,
        sessionRepository,
        notificationService,
      });
  
      const startedAt = Date.now();
  
      const result = await handler.execute(new CreateSessionCommand({
        tutorId: 1,
        studentId: 1,
        startsAt: '2035-07-01T10:00:00.000Z',
        endsAt: '2035-07-01T11:00:00.000Z',
        topic: 'Geometry',
      }));
  
      const durationMs = Date.now() - startedAt;
  
      expect(result).toEqual({ id: 1 });
      expect(durationMs).toBeGreaterThanOrEqual(15);
      expect(notificationService.listByTutorId(1)).toHaveLength(1);
    });
  
    test('synchronous notification failure does not rollback main operation', async () => {
      const notificationService = new InMemoryNotificationService();
      notificationService.failOnce();
  
      const sessionRepository = {
        hasOverlap: jest.fn(async () => false),
        save: jest.fn(async (session) => new Session({
          id: 1,
          tutorId: session.tutorId,
          studentId: session.studentId,
          startsAt: session.timeRange.startsAt,
          endsAt: session.timeRange.endsAt,
          topic: session.topic,
        })),
      };
  
      const sessionFactory = new SessionFactory({
        studentRepository: {
          findByIdForTutor: jest.fn(async () => new Student({
            id: 1,
            tutorId: 1,
            fullName: 'Egor Petrov',
            subject: 'Math',
          })),
        },
        sessionRepository,
      });
  
      const handler = new CreateSessionCommandHandler({
        sessionFactory,
        sessionRepository,
        notificationService,
      });
  
      const result = await handler.execute(new CreateSessionCommand({
        tutorId: 1,
        studentId: 1,
        startsAt: '2035-07-01T10:00:00.000Z',
        endsAt: '2035-07-01T11:00:00.000Z',
        topic: 'Geometry',
      }));
  
      expect(result).toEqual({ id: 1 });
      expect(sessionRepository.save).toHaveBeenCalledTimes(1);
      expect(notificationService.listByTutorId(1)).toHaveLength(0);
      expect(handler.lastNotificationError).toBeInstanceOf(Error);
    });
  
    test('asynchronous notification is handled after command publishes event', async () => {
      const eventBus = new InProcessEventBus();
      const notificationService = new InMemoryNotificationService({ delayMs: 30 });
  
      const subscriber = new NotificationEventSubscriber({
        eventBus,
        notificationService,
      });
  
      subscriber.register();
  
      const studentRepository = {
        save: jest.fn(async (student) => new Student({
          id: 1,
          tutorId: student.tutorId,
          fullName: student.fullName,
          subject: student.subject,
          email: student.email ? student.email.toString() : null,
        })),
      };
  
      const handler = new CreateStudentCommandHandler({
        studentFactory: new StudentFactory(),
        studentRepository,
        eventBus,
      });
  
      const result = await handler.execute(new CreateStudentCommand({
        tutorId: 1,
        fullName: 'Egor Petrov',
        subject: 'Math',
        email: 'egor@example.com',
      }));
  
      expect(result).toEqual({ id: 1 });
      expect(notificationService.listByTutorId(1)).toHaveLength(0);
  
      await eventBus.drain();
  
      expect(notificationService.listByTutorId(1)).toHaveLength(1);
    });
  
    test('asynchronous notification handler is idempotent for duplicated event', async () => {
      const eventBus = new InProcessEventBus();
      const notificationService = new InMemoryNotificationService();
  
      const subscriber = new NotificationEventSubscriber({
        eventBus,
        notificationService,
      });
  
      subscriber.register();
  
      const event = new StudentCreatedEvent({
        eventId: 'student-created-fixed-event-id',
        tutorId: 1,
        studentId: 10,
        fullName: 'Egor Petrov',
        subject: 'Math',
        email: 'egor@example.com',
      });
  
      eventBus.publish(event);
      eventBus.publish(event);
  
      await eventBus.drain();
  
      expect(notificationService.listByTutorId(1)).toHaveLength(1);
    });
  });
