const jwt = require('jsonwebtoken');

class JwtTokenService {
  constructor(secret = process.env.JWT_SECRET || 'lab1-dev-secret') {
    this.secret = secret;
  }

  sign(user) {
    return jwt.sign(
      { sub: user.id, email: user.email.toString(), role: user.role },
      this.secret,
      { expiresIn: '2h' },
    );
  }

  verify(token) {
    return jwt.verify(token, this.secret);
  }
}

module.exports = JwtTokenService;
