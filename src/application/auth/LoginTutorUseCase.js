const UnauthorizedError = require('../../domain/errors/UnauthorizedError');
const ValidationError = require('../../domain/errors/ValidationError');
const Email = require('../../domain/value-objects/Email');

class LoginTutorUseCase {
  constructor({ userRepository, passwordHasher, tokenService }) {
    this.userRepository = userRepository;
    this.passwordHasher = passwordHasher;
    this.tokenService = tokenService;
  }

  async execute({ email, password }) {
    if (typeof password !== 'string' || password.length === 0) {
      throw new ValidationError('Invalid credentials', ['password is required']);
    }

    const normalizedEmail = new Email(email);
    const user = await this.userRepository.findByEmail(normalizedEmail.toString());

    if (!user) {
      throw new UnauthorizedError('Invalid email or password');
    }

    const isPasswordValid = await this.passwordHasher.compare(password, user.passwordHash);

    if (!isPasswordValid) {
      throw new UnauthorizedError('Invalid email or password');
    }

    return {
      token: this.tokenService.sign(user),
      user,
    };
  }
}

module.exports = LoginTutorUseCase;
