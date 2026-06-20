const bcrypt = require('bcryptjs');

class BcryptPasswordHasher {
  async hash(rawPassword) {
    return bcrypt.hash(rawPassword, 10);
  }

  async compare(rawPassword, passwordHash) {
    return bcrypt.compare(rawPassword, passwordHash);
  }
}

module.exports = BcryptPasswordHasher;
