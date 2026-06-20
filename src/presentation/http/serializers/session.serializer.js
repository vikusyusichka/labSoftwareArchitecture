function serializeSession(session) {
    if (!session) return null;
  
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
  
  module.exports = { serializeSession };
