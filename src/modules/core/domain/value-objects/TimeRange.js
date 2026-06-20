const ValidationError = require('../errors/ValidationError');

class TimeRange {
  constructor(startsAt, endsAt, options = {}) {
    const { allowPast = false } = options;
    const startDate = new Date(startsAt);
    const endDate = new Date(endsAt);
    const errors = [];

    if (!startsAt || Number.isNaN(startDate.getTime())) {
      errors.push('startsAt must be a valid ISO date');
    }

    if (!endsAt || Number.isNaN(endDate.getTime())) {
      errors.push('endsAt must be a valid ISO date');
    }

    if (errors.length === 0 && startDate >= endDate) {
      errors.push('startsAt must be earlier than endsAt');
    }

    if (errors.length === 0 && !allowPast && startDate.getTime() <= Date.now()) {
      errors.push('startsAt must be in the future');
    }

    if (errors.length > 0) {
      throw new ValidationError('Invalid time range', errors);
    }

    this.startsAt = startDate.toISOString();
    this.endsAt = endDate.toISOString();
    Object.freeze(this);
  }

  overlaps(other) {
    const start = new Date(this.startsAt).getTime();
    const end = new Date(this.endsAt).getTime();
    const otherStart = new Date(other.startsAt).getTime();
    const otherEnd = new Date(other.endsAt).getTime();

    return start < otherEnd && end > otherStart;
  }

  hasStarted(now = new Date()) {
    return new Date(this.startsAt).getTime() <= now.getTime();
  }

  toJSON() {
    return {
      startsAt: this.startsAt,
      endsAt: this.endsAt,
    };
  }
}

module.exports = TimeRange;
