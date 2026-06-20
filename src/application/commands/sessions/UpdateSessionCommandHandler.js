const NotFoundError = require('../../../domain/errors/NotFoundError');

class UpdateSessionCommandHandler {
  constructor({ sessionRepository, sessionFactory }) {
    this.sessionRepository = sessionRepository;
    this.sessionFactory = sessionFactory;
  }

  async execute(command) {
    const session = await this.sessionRepository.findByIdForTutor(command.id, command.tutorId);

    if (!session) {
      throw new NotFoundError('Session not found');
    }

    const updates = command.updates || {};
    const candidateStudentId = updates.studentId !== undefined ? updates.studentId : session.studentId;
    const candidateStartsAt = updates.startsAt || session.timeRange.startsAt;
    const candidateEndsAt = updates.endsAt || session.timeRange.endsAt;

    await this.sessionFactory.ensureCanUseSlot({
      tutorId: command.tutorId,
      studentId: candidateStudentId,
      startsAt: candidateStartsAt,
      endsAt: candidateEndsAt,
      excludeSessionId: session.id,
    });

    if (updates.studentId !== undefined) {
      session.changeStudent(updates.studentId);
    }

    if (updates.startsAt !== undefined || updates.endsAt !== undefined) {
      session.reschedule(candidateStartsAt, candidateEndsAt);
    }

    if (updates.topic !== undefined) {
      session.changeTopic(updates.topic);
    }

    const savedSession = await this.sessionRepository.save(session);

    return { id: savedSession.id };
  }
}

module.exports = UpdateSessionCommandHandler;
