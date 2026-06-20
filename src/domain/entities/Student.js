const Email = require('../value-objects/Email');
const ValidationError = require('../errors/ValidationError');

const ALLOWED_STATUSES = ['active', 'archived'];

class Student {
  constructor({
    id = null,
    tutorId,
    fullName,
    subject,
    email = null,
    status = 'active',
    balance = 0,
    createdAt = null,
    updatedAt = null,
  }) {
    this.id = id === null ? null : Number(id);
    this.tutorId = Number(tutorId);
    this.createdAt = createdAt || new Date().toISOString();
    this.updatedAt = updatedAt || new Date().toISOString();

    this.rename(fullName);
    this.changeSubject(subject);
    this.changeEmail(email);
    this.changeStatus(status);
    this.setBalance(balance);
  }

  rename(fullName) {
    if (typeof fullName !== 'string' || fullName.trim().length < 2) {
      throw new ValidationError('Invalid student', ['fullName must contain at least 2 characters']);
    }

    this.fullName = fullName.trim();
    this.touch();
  }

  changeSubject(subject) {
    if (typeof subject !== 'string' || subject.trim().length === 0) {
      throw new ValidationError('Invalid student', ['subject is required']);
    }

    this.subject = subject.trim();
    this.touch();
  }

  changeEmail(email) {
    if (email === undefined || email === null || email === '') {
      this.email = null;
    } else {
      this.email = new Email(email);
    }

    this.touch();
  }

  changeStatus(status) {
    if (!ALLOWED_STATUSES.includes(status)) {
      throw new ValidationError('Invalid student', ['status must be active or archived']);
    }

    this.status = status;
    this.touch();
  }

  setBalance(balance) {
    const numericBalance = Number(balance);

    if (!Number.isFinite(numericBalance)) {
      throw new ValidationError('Invalid student', ['balance must be a number']);
    }

    this.balance = numericBalance;
    this.touch();
  }

  update(fields = {}) {
    if (fields.fullName !== undefined) this.rename(fields.fullName);
    if (fields.subject !== undefined) this.changeSubject(fields.subject);
    if (fields.email !== undefined) this.changeEmail(fields.email);
    if (fields.status !== undefined) this.changeStatus(fields.status);
    if (fields.balance !== undefined) this.setBalance(fields.balance);
  }

  touch() {
    this.updatedAt = new Date().toISOString();
  }
}

module.exports = Student;
