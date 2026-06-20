class SessionScheduledEvent {
    constructor({
      eventId = null,
      tutorId,
      sessionId,
      studentId,
      startsAt,
      endsAt,
      topic = null,
      occurredAt = new Date().toISOString(),
    }) {
      this.name = 'SessionScheduled';
      this.eventId = eventId || `session-scheduled:${sessionId}:${Date.now()}:${Math.random().toString(36).slice(2)}`;
      this.tutorId = Number(tutorId);
      this.sessionId = Number(sessionId);
      this.studentId = Number(studentId);
      this.startsAt = startsAt;
      this.endsAt = endsAt;
      this.topic = topic;
      this.occurredAt = occurredAt;
  
      Object.freeze(this);
    }
  }
  
  module.exports = SessionScheduledEvent;
