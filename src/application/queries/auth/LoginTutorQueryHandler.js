const Email = require('../../../domain/value-objects/Email');
const ValidationError = require('../../../domain/errors/ValidationError');
const UnauthorizedError = require('../../../domain/errors/UnauthorizedError');

class LoginTutorQueryHandler {
  constructor({ userReadRepository, passwordHasher, tokenService }) {
    this.userReadRepository = userReadRepository;
    this.passwordHasher = passwordHasher;
    this.tokenService = tokenService;
  }

  async execute(query) {
    if (typeof query.password !== 'string' || query.password.length === 0) {
      throw new ValidationError('Invalid credentials', ['password is required']);
    }

    const email = new Email(query.email);
    const user = await this.userReadRepository.findAuthByEmail(email.toString());

    if (!user) {
      throw new UnauthorizedError('Invalid email or password');
    }

    const isPasswordValid = await this.passwordHasher.compare(query.password, user.passwordHash);

    if (!isPasswordValid) {
      throw new UnauthorizedError('Invalid email or password');
    }

    const token = this.tokenService.sign(user);

    return {
      token,
      user: {
        id: user.id,
        email: user.email,
        fullName: user.fullName,
        role: user.role,
        createdAt: user.createdAt,
      },
    };
  }
}

module.exports = LoginTutorQueryHandler;
