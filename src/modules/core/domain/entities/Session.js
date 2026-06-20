const TimeRange = require('../value-objects/TimeRange');
const ValidationError = require('../errors/ValidationError');
const ConflictError = require('../errors/ConflictError');

const ALLOWED_STATUSES = ['scheduled', 'cancelled', 'completed'];

class Session {
  constructor({
    id = null,
    tutorId,
    studentId,
    startsAt,
    endsAt,
    topic = null,
    status = 'scheduled',
    createdAt = null,
    updatedAt = null,
    allowPast = false,
  }) {
    if (!ALLOWED_STATUSES.includes(status)) {
      throw new ValidationError('Invalid session', ['status must be scheduled, cancelled or completed']);
    }

    this.id = id === null ? null : Number(id);
    this.tutorId = Number(tutorId);
    this.studentId = Number(studentId);
    this.timeRange = new TimeRange(startsAt, endsAt, { allowPast });
    this.topic = topic ? String(topic).trim() : null;
    this.status = status;
    this.createdAt = createdAt || new Date().toISOString();
    this.updatedAt = updatedAt || new Date().toISOString();
  }

  reschedule(startsAt, endsAt) {
    this.timeRange = new TimeRange(startsAt, endsAt);
    this.touch();
  }

  changeStudent(studentId) {
    this.studentId = Number(studentId);
    this.touch();
  }

  changeTopic(topic) {
    this.topic = topic ? String(topic).trim() : null;
    this.touch();
  }

  cancel() {
    if (this.status === 'completed') {
      throw new ConflictError('Cannot cancel a completed session');
    }

    this.status = 'cancelled';
    this.touch();
  }

  complete(now = new Date()) {
    if (!this.timeRange.hasStarted(now)) {
      throw new ConflictError('Cannot complete a session that has not started yet');
    }

    this.status = 'completed';
    this.touch();
  }

  touch() {
    this.updatedAt = new Date().toISOString();
  }
}

module.exports = Session;
