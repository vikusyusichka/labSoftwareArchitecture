const Email = require('../value-objects/Email');
const ValidationError = require('../errors/ValidationError');

class User {
  constructor({ id = null, email, passwordHash, fullName, role = 'tutor', createdAt = null }) {
    const errors = [];

    if (typeof fullName !== 'string' || fullName.trim().length < 2) {
      errors.push('fullName must contain at least 2 characters');
    }

    if (typeof passwordHash !== 'string' || passwordHash.length === 0) {
      errors.push('passwordHash is required');
    }

    if (role !== 'tutor') {
      errors.push('role must be tutor');
    }

    if (errors.length > 0) {
      throw new ValidationError('Invalid user', errors);
    }

    this.id = id === null ? null : Number(id);
    this.email = new Email(email);
    this.passwordHash = passwordHash;
    this.fullName = fullName.trim();
    this.role = role;
    this.createdAt = createdAt || new Date().toISOString();
  }
}

module.exports = User;
