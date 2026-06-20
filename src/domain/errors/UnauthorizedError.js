const DomainError = require('./DomainError');

class UnauthorizedError extends DomainError {
  constructor(message = 'Unauthorized') {
    super(message, 'UNAUTHORIZED_ERROR');
  }
}

module.exports = UnauthorizedError;
