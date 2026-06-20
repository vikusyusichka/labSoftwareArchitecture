const Session = require('../../../domain/entities/Session');

class SessionMapper {
  static toDomain(record) {
    if (!record) return null;

    return new Session({
      id: record.id,
      tutorId: record.tutorId,
      studentId: record.studentId,
      startsAt: record.startsAt,
      endsAt: record.endsAt,
      topic: record.topic,
      status: record.status,
      createdAt: record.createdAt,
      updatedAt: record.updatedAt,
      allowPast: true,
    });
  }

  static toPersistence(session) {
    return {
      id: session.id,
      tutorId: session.tutorId,
      studentId: session.studentId,
      startsAt: session.timeRange.startsAt,
      endsAt: session.timeRange.endsAt,
      topic: session.topic,
      status: session.status,
      createdAt: session.createdAt,
      updatedAt: session.updatedAt,
    };
  }
}

module.exports = SessionMapper;
