class AnalyticsActivity {
    constructor({
      activityId,
      type,
      tutorId,
      entityId,
      subject = null,
      occurredAt,
    }) {
      this.activityId = activityId;
      this.type = type;
      this.tutorId = Number(tutorId);
      this.entityId = Number(entityId);
      this.subject = subject;
      this.occurredAt = occurredAt;
  
      Object.freeze(this);
    }
  }
  
  module.exports = AnalyticsActivity;
