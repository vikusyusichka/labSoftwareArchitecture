const Session = require('../entities/Session');
const TimeRange = require('../value-objects/TimeRange');
const NotFoundError = require('../errors/NotFoundError');
const ConflictError = require('../errors/ConflictError');
const ValidationError = require('../errors/ValidationError');

class SessionFactory {
  constructor({ studentRepository, sessionRepository }) {
    this.studentRepository = studentRepository;
    this.sessionRepository = sessionRepository;
  }

  async createScheduled({ tutorId, studentId, startsAt, endsAt, topic }) {
    if (!studentId) {
      throw new ValidationError('Invalid session', ['studentId is required']);
    }

    const student = await this.studentRepository.findByIdForTutor(studentId, tutorId);

    if (!student) {
      throw new NotFoundError('Student not found');
    }

    const timeRange = new TimeRange(startsAt, endsAt);
    const overlaps = await this.sessionRepository.hasOverlap(tutorId, timeRange);

    if (overlaps) {
      throw new ConflictError('Session overlaps with another session');
    }

    return new Session({
      tutorId,
      studentId,
      startsAt: timeRange.startsAt,
      endsAt: timeRange.endsAt,
      topic,
      status: 'scheduled',
    });
  }

  async ensureCanUseSlot({ tutorId, studentId, startsAt, endsAt, excludeSessionId = null }) {
    if (studentId !== undefined) {
      const student = await this.studentRepository.findByIdForTutor(studentId, tutorId);

      if (!student) {
        throw new NotFoundError('Student not found');
      }
    }

    const timeRange = new TimeRange(startsAt, endsAt);
    const overlaps = await this.sessionRepository.hasOverlap(tutorId, timeRange, excludeSessionId);

    if (overlaps) {
      throw new ConflictError('Session overlaps with another session');
    }

    return timeRange;
  }
}

module.exports = SessionFactory;
