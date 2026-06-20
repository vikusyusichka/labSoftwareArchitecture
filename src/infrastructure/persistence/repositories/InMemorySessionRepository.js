const SessionMapper = require('../mappers/SessionMapper');
const TimeRange = require('../../../domain/value-objects/TimeRange');

class InMemorySessionRepository {
  constructor(database) {
    this.database = database;
  }

  async save(session) {
    const record = SessionMapper.toPersistence(session);

    if (!record.id) {
      record.id = this.database.nextId('sessions');
      this.database.sessions.push(record);
      return SessionMapper.toDomain(record);
    }

    const index = this.database.sessions.findIndex((item) => item.id === Number(record.id));

    if (index === -1) {
      this.database.sessions.push(record);
    } else {
      this.database.sessions[index] = record;
    }

    return SessionMapper.toDomain(record);
  }

  async listByTutorId(tutorId, filters = {}) {
    return this.database.sessions
      .filter((session) => {
        if (session.tutorId !== Number(tutorId)) return false;
        if (filters.studentId && session.studentId !== Number(filters.studentId)) return false;
        return true;
      })
      .map(SessionMapper.toDomain);
  }

  async findByIdForTutor(id, tutorId) {
    const record = this.database.sessions.find(
      (session) => session.id === Number(id) && session.tutorId === Number(tutorId),
    );

    return SessionMapper.toDomain(record);
  }

  async deleteByIdForTutor(id, tutorId) {
    const index = this.database.sessions.findIndex(
      (session) => session.id === Number(id) && session.tutorId === Number(tutorId),
    );

    if (index === -1) return false;
    this.database.sessions.splice(index, 1);
    return true;
  }

  async hasOverlap(tutorId, timeRange, excludeSessionId = null) {
    return this.database.sessions.some((session) => {
      if (session.tutorId !== Number(tutorId)) return false;
      if (excludeSessionId && session.id === Number(excludeSessionId)) return false;
      if (session.status === 'cancelled') return false;

      const existingRange = new TimeRange(session.startsAt, session.endsAt, { allowPast: true });
      return timeRange.overlaps(existingRange);
    });
  }

  async hasFutureScheduledForStudent(studentId, tutorId) {
    const now = Date.now();

    return this.database.sessions.some(
      (session) => session.studentId === Number(studentId)
        && session.tutorId === Number(tutorId)
        && session.status === 'scheduled'
        && new Date(session.startsAt).getTime() > now,
    );
  }
}

module.exports = InMemorySessionRepository;
