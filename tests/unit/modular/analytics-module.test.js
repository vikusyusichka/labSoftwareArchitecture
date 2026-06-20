const { createAnalyticsModule } = require('../../../src/modules/analytics/public-api');
const InProcessEventBus = require('../../../src/modules/core/infrastructure/events/InProcessEventBus');
const {
  StudentCreatedEvent,
  SessionScheduledEvent,
} = require('../../../src/modules/core/application/events');

describe('Analytics module', () => {
  test('builds analytics projection from core events through ACL', async () => {
    const eventBus = new InProcessEventBus();
    const analytics = createAnalyticsModule({ eventBus });

    eventBus.publish(new StudentCreatedEvent({
      eventId: 'student-created-1',
      tutorId: 1,
      studentId: 10,
      fullName: 'Egor Petrov',
      subject: 'Math',
      email: 'egor@example.com',
      occurredAt: '2035-07-01T09:00:00.000Z',
    }));

    eventBus.publish(new SessionScheduledEvent({
      eventId: 'session-scheduled-1',
      tutorId: 1,
      sessionId: 20,
      studentId: 10,
      startsAt: '2035-07-01T10:00:00.000Z',
      endsAt: '2035-07-01T11:00:00.000Z',
      topic: 'Geometry',
      occurredAt: '2035-07-01T09:05:00.000Z',
    }));

    await eventBus.drain();

    const projection = await analytics.repositories.analyticsRepository.getByTutorId(1);

    expect(projection.toReadModel()).toMatchObject({
      tutorId: 1,
      studentsCreated: 1,
      sessionsScheduled: 1,
      subjects: {
        Math: 1,
      },
      lastStudentCreatedAt: '2035-07-01T09:00:00.000Z',
      lastSessionScheduledAt: '2035-07-01T09:05:00.000Z',
    });
  });

  test('analytics handler is idempotent for duplicated core event', async () => {
    const eventBus = new InProcessEventBus();
    const analytics = createAnalyticsModule({ eventBus });

    const event = new StudentCreatedEvent({
      eventId: 'student-created-duplicate',
      tutorId: 1,
      studentId: 10,
      fullName: 'Egor Petrov',
      subject: 'Math',
      email: 'egor@example.com',
    });

    eventBus.publish(event);
    eventBus.publish(event);

    await eventBus.drain();

    const projection = await analytics.repositories.analyticsRepository.getByTutorId(1);

    expect(projection.toReadModel().studentsCreated).toBe(1);
    expect(projection.toReadModel().subjects.Math).toBe(1);
  });
});
