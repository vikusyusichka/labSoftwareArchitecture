const DomainError = require('./DomainError');

class NotFoundError extends DomainError {
  constructor(message) {
    super(message, 'NOT_FOUND_ERROR');
  }
}

module.exports = NotFoundError;
