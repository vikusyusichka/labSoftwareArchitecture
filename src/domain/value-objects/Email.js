const ValidationError = require('../errors/ValidationError');

class Email {
  constructor(value) {
    if (value instanceof Email) {
      return value;
    }

    if (!Email.isValid(value)) {
      throw new ValidationError('email must be valid', ['email must be valid']);
    }

    this.value = String(value).trim().toLowerCase();
    Object.freeze(this);
  }

  static isValid(value) {
    return typeof value === 'string'
      && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
  }

  equals(other) {
    return other instanceof Email && other.value === this.value;
  }

  toString() {
    return this.value;
  }
}

module.exports = Email;
