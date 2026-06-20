class DomainError extends Error {
    constructor(message, code = 'DOMAIN_ERROR') {
      super(message);
      this.name = this.constructor.name;
      this.code = code;
    }
  }
  
  module.exports = DomainError;
