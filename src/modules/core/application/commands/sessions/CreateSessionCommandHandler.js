const { SessionScheduledEvent } = require('../../events');

class CreateSessionCommandHandler {
  constructor({
    sessionFactory,
    sessionRepository,
    notificationService = null,
    eventBus = null,
  }) {
    this.sessionFactory = sessionFactory;
    this.sessionRepository = sessionRepository;
    this.notificationService = notificationService;
    this.eventBus = eventBus;
    this.lastNotificationError = null;
  }

  async execute(command) {
    const session = await this.sessionFactory.createScheduled({
      tutorId: command.tutorId,
      studentId: command.studentId,
      startsAt: command.startsAt,
      endsAt: command.endsAt,
      topic: command.topic,
    });

    const savedSession = await this.sessionRepository.save(session);

    if (this.notificationService) {
      try {
        await this.notificationService.sendTutorNotification({
          tutorId: savedSession.tutorId,
          type: 'SESSION_SCHEDULED',
          title: 'New session scheduled',
          body: `Session "${savedSession.topic || 'Untitled session'}" was scheduled.`,
          entityId: savedSession.id,
          idempotencyKey: `session-scheduled:${savedSession.id}`,
          data: {
            sessionId: savedSession.id,
            studentId: savedSession.studentId,
            startsAt: savedSession.timeRange.startsAt,
            endsAt: savedSession.timeRange.endsAt,
            topic: savedSession.topic,
          },
        });
      } catch (error) {
        this.lastNotificationError = error;
      }
    }

    if (this.eventBus) {
      this.eventBus.publish(new SessionScheduledEvent({
        tutorId: savedSession.tutorId,
        sessionId: savedSession.id,
        studentId: savedSession.studentId,
        startsAt: savedSession.timeRange.startsAt,
        endsAt: savedSession.timeRange.endsAt,
        topic: savedSession.topic,
      }));
    }

    return { id: savedSession.id };
  }
}

module.exports = CreateSessionCommandHandler;
