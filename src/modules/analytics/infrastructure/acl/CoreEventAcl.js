const AnalyticsActivity = require('../../domain/AnalyticsActivity');

class CoreEventAcl {
  toStudentCreatedActivity(coreEvent) {
    return new AnalyticsActivity({
      activityId: coreEvent.eventId,
      type: 'STUDENT_CREATED',
      tutorId: coreEvent.tutorId,
      entityId: coreEvent.studentId,
      subject: coreEvent.subject,
      occurredAt: coreEvent.occurredAt,
    });
  }

  toSessionScheduledActivity(coreEvent) {
    return new AnalyticsActivity({
      activityId: coreEvent.eventId,
      type: 'SESSION_SCHEDULED',
      tutorId: coreEvent.tutorId,
      entityId: coreEvent.sessionId,
      subject: null,
      occurredAt: coreEvent.occurredAt,
    });
  }
}

module.exports = CoreEventAcl;
