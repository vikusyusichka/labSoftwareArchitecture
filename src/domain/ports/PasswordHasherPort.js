class PasswordHasherPort {
    async hash(rawPassword) { throw new Error('Not implemented'); }
    async compare(rawPassword, passwordHash) { throw new Error('Not implemented'); }
  }
  
  module.exports = PasswordHasherPort;
