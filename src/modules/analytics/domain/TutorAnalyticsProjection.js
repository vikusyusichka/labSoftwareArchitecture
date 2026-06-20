class TutorAnalyticsProjection {
    constructor({
      tutorId,
      studentsCreated = 0,
      sessionsScheduled = 0,
      subjects = {},
      lastStudentCreatedAt = null,
      lastSessionScheduledAt = null,
      updatedAt = null,
    }) {
      this.tutorId = Number(tutorId);
      this.studentsCreated = Number(studentsCreated);
      this.sessionsScheduled = Number(sessionsScheduled);
      this.subjects = { ...subjects };
      this.lastStudentCreatedAt = lastStudentCreatedAt;
      this.lastSessionScheduledAt = lastSessionScheduledAt;
      this.updatedAt = updatedAt || new Date().toISOString();
    }
  
    recordStudentCreated(activity) {
      this.studentsCreated += 1;
  
      if (activity.subject) {
        this.subjects[activity.subject] = (this.subjects[activity.subject] || 0) + 1;
      }
  
      this.lastStudentCreatedAt = activity.occurredAt;
      this.touch();
    }
  
    recordSessionScheduled(activity) {
      this.sessionsScheduled += 1;
      this.lastSessionScheduledAt = activity.occurredAt;
      this.touch();
    }
  
    touch() {
      this.updatedAt = new Date().toISOString();
    }
  
    toReadModel() {
      return {
        tutorId: this.tutorId,
        studentsCreated: this.studentsCreated,
        sessionsScheduled: this.sessionsScheduled,
        subjects: { ...this.subjects },
        lastStudentCreatedAt: this.lastStudentCreatedAt,
        lastSessionScheduledAt: this.lastSessionScheduledAt,
        updatedAt: this.updatedAt,
      };
    }
  }
  
  module.exports = TutorAnalyticsProjection;
