const DomainError = require('./DomainError');

class ConflictError extends DomainError {
  constructor(message) {
    super(message, 'CONFLICT_ERROR');
  }
}

module.exports = ConflictError;
