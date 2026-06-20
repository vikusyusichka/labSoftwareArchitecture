class StudentCreatedEvent {
    constructor({
      eventId = null,
      tutorId,
      studentId,
      fullName,
      subject,
      email = null,
      occurredAt = new Date().toISOString(),
    }) {
      this.name = 'StudentCreated';
      this.eventId = eventId || `student-created:${studentId}:${Date.now()}:${Math.random().toString(36).slice(2)}`;
      this.tutorId = Number(tutorId);
      this.studentId = Number(studentId);
      this.fullName = fullName;
      this.subject = subject;
      this.email = email;
      this.occurredAt = occurredAt;
  
      Object.freeze(this);
    }
  }
  
  module.exports = StudentCreatedEvent;
